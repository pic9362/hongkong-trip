/* ============================================================
 * 여행 데이터 (여행지·날짜를 바꿀 때 이 파일만 수정합니다)
 * conf: ok=사용자 제공/첨부 일정표 기재, plan=계획상 추정, check=확인 필요
 * 좌표(ll)는 지도 표시·날씨 조회용 "대략 좌표"이며 정밀 검증 전입니다.
 * ============================================================ */
window.TRIP = {
  id: "hkmo-2026-12",
  brand: "연말 홍콩·마카오 4박 6일 혼자 여행",
  shortTitle: "홍콩·마카오",
  start: "2026-12-24",
  end: "2026-12-29",
  tz: "Asia/Hong_Kong",      // 여행지 시간대 (UTC+8, 일광절약시간 없음)
  off: "+08:00",
  homeOff: "+09:00",         // 한국과 1시간 차이 (한국이 1시간 빠름)
  lang: "yue",               // 광둥어(번체 표기)
  voiceLang: "zh-HK",
  currency: "HKD", currency2: "MOP", displayCurrency: "KRW",
  phone: { HK: "+852", MO: "+853", KR: "+82" },
  transport: "대중교통 (지하철·버스·트램·페리)",
  travelers: 1,
  base: "./",
  checked: "2026-12-19",
  weatherPoint: [22.2889, 114.1932],
  tagline: "포트리스 힐(홍콩섬 동부) 숙소를 기점으로 홍콩섬·구룡·마카오 당일치기를 돌고, 마지막 밤 AEL로 공항에 가는 혼자 여행",
  intensity: "보통"
};

window.TRIPDATA = {
/* ---------- 장소 ---------- */
places: {
 icn:{ko:"인천국제공항",local:"인천국제공항",pron:"",area:"인천",ll:[37.4602,126.4407],q:"인천국제공항 제2여객터미널",noWx:1,off:{t:"인천공항 공식",u:"https://www.airport.kr/"},tip:"대한항공은 제2여객터미널(T2)을 이용합니다.",tipConf:"ok"},
 hkg:{ko:"홍콩국제공항",local:"香港國際機場",pron:"횡꽁 꿕짜이 께이청",mean:"홍콩 국제공항",area:"첵랍콕",ll:[22.3080,113.9185],q:"香港國際機場 一號客運大樓 Hong Kong International Airport Terminal 1",tip:"제1터미널(T1)을 이용합니다.",tipConf:"ok",off:{t:"홍콩공항 공식",u:"https://www.hongkongairport.com/"},access:"공항철도(AEL)로 홍콩역까지 약 24분(첨부 기재)"},
 hotel:{ko:"iclub 포트리스 힐 호텔",local:"iclub炮台山酒店",pron:"아이클럽 파우토이산 자우딤",mean:"iclub 포트리스 힐 호텔(炮台山=포트리스 힐)",area:"포트리스 힐(홍콩섬 동부)",ll:[22.2889,114.1932],q:"iclub Fortress Hill Hotel, 18 Merlin Street, Hong Kong",off:{t:"공식 안내 검색",u:"https://www.google.com/search?q=iclub+Fortress+Hill+Hotel+official"},access:"MTR 아일랜드선 포트리스 힐역 인근(정확한 출구·도보시간 확인 필요)"},
 hhk:{ko:"호흥키 (코즈웨이베이)",local:"何洪記",pron:"호훙께이",mean:"식당 상호(뜻 없음, 사람 이름식 상호)",area:"코즈웨이베이",ll:[22.2780,114.1832],q:"何洪記 Ho Hung Kee Causeway Bay Hong Kong"},
 tstp:{ko:"침사추이 프롬나드",local:"尖沙咀海濱花園",pron:"쩜사쪼이 호이빤 파윤",mean:"침사추이 해변 정원(산책로)",area:"침사추이",ll:[22.2937,114.1730],q:"尖沙咀海濱花園 Tsim Sha Tsui Promenade Hong Kong",hl:1,why:"빅토리아 하버 건너 홍콩섬 빌딩 야경을 보는 대표 장소입니다. 크리스마스이브 야경 코스의 중심입니다.",todo:["하버 건너편 홍콩섬 스카이라인 촬영","야경이 좋은 난간 자리는 일찍 확보"],stay:60,cost:"무료(입장료 없음)",access:"MTR 침사추이역 또는 동쪽 출구 방향 도보(정확한 출구 확인 필요)",off:{t:"홍콩관광청",u:"https://www.discoverhongkong.com/"},tip:"'심포니 오브 라이츠' 공연 여부·시간은 당일 공식 안내를 확인하세요.",tipConf:"check"},
 man_mo:{ko:"만모사원",local:"文武廟",pron:"만모미우",mean:"문(文)의 신 문창제와 무(武)의 신 관우를 모신 사원",area:"성완·소호",ll:[22.2840,114.1500],q:"文武廟 Man Mo Temple Sheung Wan Hong Kong",hl:1,why:"천장에 매달린 대형 나선형 향이 대표 풍경인 도교 사원입니다.",todo:["나선형 향 아래에서 올려다보기","향 연기에 대비해 렌즈·옷 관리"],stay:40,cost:"확인 필요",access:"성완역에서 도보 또는 소호 쪽 언덕길(확인 필요)",off:{t:"홍콩관광청",u:"https://www.discoverhongkong.com/"}},
 graham:{ko:"소호 벽화거리 (그레이엄 스트리트)",local:"嚤囉街 / 荷李活道一帶壁畫",pron:"",area:"소호",ll:[22.2838,114.1525],q:"Graham Street Wall Mural Hong Kong",why:"파란 바탕에 옛 홍콩 주상복합이 그려진 벽화 포토스팟입니다.",todo:["벽화 앞 사진","주변 시장 골목 구경"],stay:25,cost:"무료",access:"만모사원에서 도보 3~7분(첨부 기재)"},
 escalator:{ko:"미드레벨 에스컬레이터",local:"中環至半山自動扶梯",pron:"쭝완 찌 분산 지동푸타이",mean:"센트럴~미드레벨 구간 에스컬레이터",area:"센트럴·소호",ll:[22.2830,114.1548],q:"Central-Mid-Levels Escalator Hong Kong",why:"세계 최장급 옥외 에스컬레이터로 소호 거리를 편하게 둘러볼 수 있습니다.",todo:["일부 구간만 타고 소호 골목 구경","중간 층 골목 카페 확인"],stay:30,cost:"무료",access:"전 구간 도보(첨부 기재)",tip:"운행 방향(오전 하행/이후 상행)은 현지에서 확인하세요.",tipConf:"check"},
 tai_kwun:{ko:"타이퀀 (대관)",local:"大館",pron:"따이꾼",mean:"'큰 관청'. 옛 경찰서·감옥을 개조한 문화공간",area:"센트럴",ll:[22.2814,114.1536],q:"大館 Tai Kwun Hong Kong",why:"옛 경찰서와 감옥 건물을 개조한 복합문화예술공간입니다.",todo:["중정과 옛 건물 외관 둘러보기","전시는 시간이 맞을 때만"],stay:45,cost:"확인 필요(전시별 상이)",access:"소호에서 도보(첨부 기재)",off:{t:"타이퀀 공식",u:"https://www.taikwun.hk/"},tip:"12/25 개방 시간은 공식 사이트에서 확인하세요.",tipConf:"check"},
 kennedy:{ko:"케네디 타운 농구장 포토스팟",local:"堅尼地城 (新海旁)",pron:"낀네이데이싱",mean:"케네디 타운(홍콩섬 서쪽 끝)",area:"케네디 타운",ll:[22.2810,114.1285],q:"Basketball Courts Kennedy Town Playground Hong Kong",why:"철조망 너머로 바다·트램·고층 아파트가 겹치는 뷰포인트입니다.",todo:["농구장 철조망 포토스팟","신해방 해변 산책로 걷기","% 아라비카에서 커피"],stay:100,cost:"무료",access:"MTR 아일랜드선 센트럴→케네디 타운역 약 10분 + 도보(첨부 기재)"},
 peak:{ko:"빅토리아 피크",local:"太平山頂",pron:"타이펭산딩",mean:"태평산 정상",area:"피크",ll:[22.2759,114.1455],q:"太平山頂 Victoria Peak Hong Kong",hl:1,why:"홍콩섬과 구룡반도 스카이라인을 한눈에 보는 대표 야경 명소입니다.",todo:["피크트램 탑승","일몰~야경 감상","버스로 하산"],stay:120,cost:"트램·전망대 요금 확인 필요",access:"센트럴 가든로드 피크트램 승강장 → 트램 / 하산은 15번 버스(첨부 기재)",off:{t:"피크트램·피크타워 공식",u:"https://www.thepeak.com.hk/"},tip:"크리스마스 당일은 트램 대기가 길 수 있습니다. 라이브캠은 공식 사이트에서 확인하세요(제공 여부 확인 필요).",tipConf:"check"},
 lkf:{ko:"란콰이퐁",local:"蘭桂坊",pron:"란꽈이퐁",mean:"지명(난초 계수나무 거리)",area:"센트럴",ll:[22.2810,114.1555],q:"蘭桂坊 Lan Kwai Fong Hong Kong",why:"피크에서 내려와 가볍게 산책하기 좋은 번화가입니다.",todo:["거리 산책"],stay:45,cost:"무료",access:"버스 하산 후 도보",tip:"크리스마스 연휴에는 매우 붐빌 수 있습니다.",tipConf:"plan"},
 yick:{ko:"익청빌딩",local:"益昌大廈",pron:"약청 다이하",mean:"익창(益昌) 빌딩",area:"쿼리베이·타이쿠",ll:[22.2866,114.2118],q:"益昌大廈 Yick Cheong Building Quarry Bay Hong Kong",hl:1,why:"ㄷ자로 밀집한 수직 아파트 단지의 대칭 구도 포토스팟입니다.",todo:["중정 아래에서 위로 촬영","주민 생활 공간이므로 정숙 유지"],stay:40,cost:"무료",access:"MTR 타이쿠역 B출구 도보 3분(첨부 기재)",tip:"주거 단지라 촬영 에티켓을 지키세요.",tipConf:"plan"},
 dragon:{ko:"드래곤스백 능선 트레킹",local:"龍脊",pron:"롱쪽",mean:"용의 등뼈(능선)",area:"홍콩섬 남동부",ll:[22.2380,114.2370],q:"龍脊 Dragon's Back Hong Kong",hl:1,why:"남중국해와 해안 능선이 탁 트인 홍콩 대표 트레일입니다.",todo:["능선 전망대에서 해안 감상","빅웨이브베이로 하산","물·간식·편한 신발 지참"],stay:180,cost:"무료(교통비 별도)",access:"MTR 타이쿠→샤우케이완역 A3출구→9번 버스(첨부 기재)",off:{t:"홍콩관광청",u:"https://www.discoverhongkong.com/"},tip:"비·강풍·피로 시 생략하세요. 일몰 전 하산이 안전합니다.",tipConf:"plan"},
 bwb:{ko:"빅웨이브베이",local:"大浪灣",pron:"다이롱완",mean:"큰 파도 만",area:"홍콩섬 남동부",ll:[22.2530,114.2527],q:"大浪灣 Big Wave Bay Hong Kong",why:"드래곤스백 하산 지점으로 휴식·식사를 합니다.",todo:["해변에서 휴식","귀가 교통편 선택"],stay:45,cost:"확인 필요",access:"드래곤스백 하산 후 도보"},
 stanley:{ko:"스탠리 마켓·블레이크 부두",local:"赤柱市集",pron:"첵츄 시집",mean:"스탠리 시장",area:"스탠리",ll:[22.2190,114.2110],q:"赤柱市集 Stanley Market Hong Kong",why:"남부 해안 마을의 노천 시장과 해변 산책을 즐기는 휴양지입니다.",todo:["마켓 구경","블레이크 부두 산책","해변가 카페·펍 휴식"],stay:90,cost:"확인 필요",access:"빅웨이브베이에서 택시 약 15분 또는 9번+14번 버스(첨부 기재) / 귀가는 260번 급행(센트럴행 약 45분)",off:{t:"홍콩관광청",u:"https://www.discoverhongkong.com/"}},
 sso:{ko:"삼수이포 (오이만상 일대)",local:"深水埗",pron:"쌈쇠이보",mean:"지명",area:"삼수이포",ll:[22.3306,114.1622],q:"愛文生 Oi Man Sang Sham Shui Po Hong Kong",why:"구룡반도 로컬 야식 동네입니다.",todo:["다이파이동 식사"],stay:70,cost:"식비 확인 필요",access:"MTR 췬완선 삼수이포역(첨부: 췬완선 이동)"},
 macau_hk:{ko:"홍콩-마카오 페리터미널 (성완)",local:"港澳碼頭 (信德中心)",pron:"꽁오 마타우",mean:"홍콩-마카오 부두(신덕센터)",area:"성완",ll:[22.2870,114.1520],q:"港澳碼頭 Hong Kong Macau Ferry Terminal Sheung Wan",off:{t:"터보젯 공식",u:"https://www.turbojet.com.hk/"},access:"MTR 성완역 인근(출구 확인 필요)",tip:"여권 필수. 시간표·좌석 예약 필요 여부는 공식 사이트에서 확인하세요.",tipConf:"check"},
 macau_out:{ko:"마카오 외항 페리터미널",local:"外港客運碼頭",pron:"오이꽁 학완 마타우",mean:"마카오 외항 여객터미널",area:"마카오 반도",ll:[22.1940,113.5560],q:"外港客運碼頭 Macau Outer Harbour Ferry Terminal",access:"성완발 페리 도착지(첨부는 '마카오 도착'만 기재 / 도착 터미널 확인 필요)",tip:"입경 심사 시간을 여유 있게 잡으세요.",tipConf:"check"},
 senado:{ko:"세나도 광장",local:"議事亭前地",pron:"이시팅 친데이",mean:"의사정(의회) 앞 광장",area:"마카오 반도",ll:[22.1934,113.5395],q:"議事亭前地 Senado Square Macau",hl:1,why:"물결 모자이크 바닥과 포르투갈풍 건물이 있는 마카오 역사 지구의 중심입니다.",todo:["광장 산책","육포·아몬드 쿠키 시식 거리로 이동"],stay:30,cost:"무료",access:"페리터미널에서 버스·택시(소요 확인 필요) 후 도보",off:{t:"마카오관광청",u:"https://www.macaotourism.gov.mo/"}},
 st_paul:{ko:"세인트 폴 성당 유적",local:"大三巴牌坊",pron:"다이삼바 파이퐁",mean:"대삼파 패방(성당 정면 외벽)",area:"마카오 반도",ll:[22.1976,113.5409],q:"大三巴牌坊 Ruins of St. Paul's Macau",hl:1,why:"화재 후 정면 외벽만 남은 17세기 성당으로 마카오 상징 랜드마크입니다.",todo:["계단 위 정면 감상","육포거리(Rua de São Paulo) 시식"],stay:50,cost:"무료(외관)",access:"세나도 광장에서 도보(첨부: 전 구간 도보)",off:{t:"마카오관광청",u:"https://www.macaotourism.gov.mo/"}},
 paixao:{ko:"연애 골목",local:"戀愛巷",pron:"륀오이홍",mean:"연애 골목",area:"마카오 반도",ll:[22.1965,113.5405],q:"Travessa da Paixão Macau 戀愛巷",why:"파스텔 외벽 사이로 세인트 폴 유적이 액자처럼 보이는 골목입니다.",todo:["골목에서 유적 프레이밍 촬영"],stay:20,cost:"무료",access:"세인트 폴 성당 유적 인근 도보"},
 coloane:{ko:"콜로안 빌리지·성 프란시스코 자비에르 성당",local:"路環村 / 聖方濟各教堂",pron:"로우완춘 / 싱퐁짜이각 까우통",mean:"로환(콜로안) 마을 / 성 프란시스코 사비에르 성당",area:"콜로안",ll:[22.1170,113.5530],q:"聖方濟各教堂 Chapel of St. Francis Xavier Coloane Macau",why:"남부 어촌 마을의 노란색 성당과 해안 골목을 느긋하게 걷습니다. 원조 에그타르트를 맛볼 수 있습니다.",todo:["성당 외관·광장 산책","로드 스토우즈 본점 에그타르트"],stay:90,cost:"확인 필요",access:"시내버스 26A번 약 35분(첨부 기재)",off:{t:"마카오관광청",u:"https://www.macaotourism.gov.mo/"}},
 taipa:{ko:"타이파 빌리지 (쿤하 거리)",local:"氹仔舊城區 (官也街)",pron:"탐짜이 까우쎙콰이 (꾼예가이)",mean:"타이파 구시가지(관야가)",area:"타이파",ll:[22.1540,113.5560],q:"官也街 Rua do Cunha Taipa Village Macau",hl:1,why:"유럽풍 골목 쿤하 거리와 먹거리가 모인 동네입니다.",todo:["쿤하 거리 산책","타이레이로이케이에서 주빠빠오"],stay:120,cost:"식비 확인 필요",access:"버스(15·21A·26A번) 또는 택시 약 15분(첨부 기재)",off:{t:"마카오관광청",u:"https://www.macaotourism.gov.mo/"}},
 cotai:{ko:"코타이 스트립 야경",local:"路氹金光大道",pron:"로탐깜꽁다이도",mean:"코타이 금광대도(리조트 거리)",area:"코타이",ll:[22.1450,113.5590],q:"路氹金光大道 Cotai Strip Macau",why:"화려한 리조트 단지의 조명 야경입니다.",todo:["리조트 외관·조명 감상","야경 후 페리터미널로 이동"],stay:90,cost:"무료(외관)",access:"타이파 빌리지에서 도보/버스(확인 필요)"},
 taipa_ferry:{ko:"타이파 페리터미널",local:"氹仔客運碼頭",pron:"탐짜이 학완 마타우",mean:"타이파 여객터미널",area:"타이파",ll:[22.1590,113.5800],q:"氹仔客運碼頭 Taipa Ferry Terminal Macau",off:{t:"터보젯 공식",u:"https://www.turbojet.com.hk/"},tip:"막배·성완행 시간은 당일 공식 시간표를 확인하세요.",tipConf:"check"},
 choi_hung:{ko:"초이홍 아파트",local:"彩虹邨",pron:"초이훙춘",mean:"무지개 마을(단지)",area:"초이홍",ll:[22.3350,114.2090],q:"彩虹邨 Choi Hung Estate Hong Kong",hl:1,why:"파스텔 무지개 외벽과 옥상 농구 코트가 어우러진 대표 포토스팟입니다.",todo:["농구장 앞 포토","주민 생활 공간 에티켓 지키기"],stay:45,cost:"무료",access:"MTR 쿤통선 초이홍역 C4출구(첨부 기재)"},
 ping_shek:{ko:"핑섹 아파트",local:"坪石邨",pron:"펭섹춘",mean:"핑섹 단지",area:"카우룽 베이·초이홍 인근",ll:[22.3265,114.2120],q:"坪石邨 Ping Shek Estate Hong Kong",why:"중정에서 올려다볼 때 정사각형 하늘이 보이는 구도입니다.",todo:["중정에서 위를 올려다본 구도 촬영"],stay:40,cost:"무료",access:"초이홍역에서 도보 약 5분(첨부 기재, 경로 확인 필요)"},
 mongkok:{ko:"몽콕 시장 거리 (금붕어·레이디스마켓)",local:"旺角 (金魚街・女人街)",pron:"웡꼭 (깜유가이 / 노이얀가이)",mean:"몽콕 / 금붕어 거리 / 여인가(레이디스마켓)",area:"몽콕",ll:[22.3190,114.1705],q:"旺角 女人街 Ladies Market Mong Kok Hong Kong",why:"시장 구경과 기념품 쇼핑, 깜와 카페 간식 코스입니다.",todo:["금붕어 거리·레이디스마켓 구경","깜와 카페 파인애플 번+밀크티","기념품 쇼핑"],stay:180,cost:"쇼핑 별도",access:"MTR 프린스에드워드·몽콕역 도보(첨부: 도보·MTR)"},
 temple:{ko:"템플스트리트 야시장",local:"廟街夜市",pron:"미우가이 예시",mean:"사원 거리 야시장",area:"조던·야우마테이",ll:[22.3055,114.1715],q:"廟街夜市 Temple Street Night Market Hong Kong",hl:1,why:"홍콩 특유의 활기찬 밤 문화를 경험하는 야시장입니다. 마지막 저녁 코스입니다.",todo:["야시장 구경","막만키 완탕면으로 마지막 저녁"],stay:120,cost:"쇼핑·식비 별도",access:"MTR 조던역 인근 도보",off:{t:"홍콩관광청",u:"https://www.discoverhongkong.com/"}},
 hk_stn:{ko:"홍콩역 (AEL 탑승장)",local:"香港站",pron:"횡꽁짬",mean:"홍콩역(공항철도 시내 터미널)",area:"센트럴",ll:[22.2850,114.1580],q:"香港站 Hong Kong Station Airport Express",off:{t:"MTR 공식",u:"https://www.mtr.com.hk/"},access:"센트럴역과 지하 연결(환승 동선 확인 필요)"}
},

/* ---------- 식당 후보 ---------- */
/* hours/addr: 구글 지도 2026-12-19 조회. budget: 추정값(구글 지도에 가격대 표시 없음, 환율 HK$1=₩190·MOP1=₩185 가정). closed 는 첨부 일정표 기재 */
restaurants: [
 {id:"r1",hours:"매일 11:00~22:00",budget:"HK$100~150 (약 ₩19,000~28,500)",addr:"12F, 500 Hennessy Rd (하이산 플레이스)",warn:"",days:[1],meal:"저녁",menu:"완탕면·죽",ko:"호흥키",local:"何洪記",pron:"호훙께이",area:"코즈웨이베이",why:"하이산 플레이스 내 미쉐린 선정 완탕면·콘지(첨부 기재). 숙소에서 가까워 도착일 저녁에 편합니다.",access:"MTR 포트리스 힐→코즈웨이베이(아일랜드선)",q:"何洪記 Ho Hung Kee Causeway Bay Hong Kong",main:1},
 {id:"r2",hours:"매일 10:00~20:30",budget:"HK$90~150 (약 ₩17,100~28,500)",addr:"34-38 Stanley St, Central",warn:"20:30에 닫으므로 늦지 않게 가세요.",days:[1],meal:"저녁",menu:"거위구이",ko:"얏록",local:"一樂燒鵝",pron:"얏록 시우응오",area:"센트럴",why:"거위구이 덮밥(첨부 기재).",access:"센트럴역(대안 동선)",q:"一樂燒鵝 Yat Lok Central Hong Kong",wait:1},
 {id:"r3",hours:"매일 10:00~23:00",budget:"HK$60~100 (약 ₩11,400~19,000)",addr:"19 Lock Rd, Tsim Sha Tsui",warn:"",days:[1],meal:"저녁",menu:"완탕면·죽",ko:"막스 누들",local:"麥奀雲吞麵世家",pron:"막응안 완탄민 사이까",area:"침사추이",why:"전통 새우 완탕면. 하버 야경 동선과 같은 구역입니다.",access:"침사추이역 인근",q:"麥奀雲吞麵世家 Mak's Noodle Tsim Sha Tsui Hong Kong"},
 {id:"r4",hours:"매일 09:00~21:00",budget:"HK$30~50 (약 ₩5,700~9,500)",addr:"48 Lock Rd, Tsim Sha Tsui",warn:"",days:[1],meal:"간식",menu:"간식·디저트",ko:"청흥키 상하이 군만두",local:"祥興記生煎包",pron:"청힝께이 쌩찐바우",area:"침사추이",why:"육즙 가득한 상하이 군만두.",access:"침사추이",q:"Cheung Hing Kee Shanghai Pan Fried Buns Tsim Sha Tsui Hong Kong"},
 {id:"r5",hours:"매일 11:00~22:30 (스타페리 부두점)",budget:"HK$25~45 (약 ₩4,750~8,550)",addr:"Star Ferry Pier G/F KP13, Tsim Sha Tsui",warn:"",days:[1],meal:"간식",menu:"간식·디저트",ko:"마미 팬케이크",local:"媽咪雞蛋仔",pron:"마미 까이단짜이",area:"홍콩 각지",why:"홍콩식 계란빵(에그와플) 체인.",access:"체인 지점(가까운 지점 확인 필요)",q:"Mammy Pancake 媽咪雞蛋仔 Hong Kong"},
 {id:"r6",hours:"월~목·토 06:30~20:30 / 일 휴무",budget:"HK$50~80 (약 ₩9,500~15,200)",addr:"7 Burd St, Sheung Wan",warn:"12/25(금) 휴무로 표시됩니다.",days:[2],meal:"조식",menu:"완탕면·죽",ko:"상기콘지",local:"生記粥品專家",pron:"쌍께이 쭉판 쮼까",area:"성완",why:"소고기·생선죽.",access:"성완역",q:"生記粥品專家 Sang Kee Congee Shop Sheung Wan Hong Kong",closed:"일요일 휴무(첨부)",main:1},
 {id:"r7",hours:"매일 10:00~22:00",budget:"HK$60~120 (약 ₩11,400~22,800)",addr:"78 Jervois St, Sheung Wan",warn:"10:00에 열어 이른 아침에는 이용할 수 없습니다.",days:[2],meal:"조식",menu:"딤섬",ko:"딤섬 스퀘어",local:"",pron:"",area:"성완",why:"가성비 좋은 로컬 딤섬.",access:"성완역",q:"Dim Sum Square Sheung Wan Hong Kong"},
 {id:"r8",hours:"월~토 08:00~15:45 / 일 휴무",budget:"HK$50~90 (약 ₩9,500~17,100)",addr:"2 Mee Lun St, Central",warn:"",days:[2],meal:"조식",menu:"면·토스트",ko:"싱흥유엔",local:"勝香園",pron:"싱힝윤",area:"센트럴·소호",why:"토마토 라면·크리스피 번.",access:"센트럴·소호",q:"勝香園 Sing Heung Yuen Central Hong Kong",closed:"일요일 휴무(첨부)",wait:1},
 {id:"r9",hours:"매일 06:00~24:00",budget:"HK$100~180 (약 ₩19,000~34,200)",addr:"249-253 Des Voeux Rd Central, Sheung Wan",warn:"",days:[2],meal:"조식",menu:"딤섬",ko:"린흥 티하우스",local:"蓮香樓",pron:"린힝라우",area:"센트럴·성완",why:"전통 딤섬 카트.",access:"센트럴·성완",q:"蓮香樓 Lin Heung Tea House Central Hong Kong"},
 {id:"r10",hours:"월~토 08:30~18:00 / 일 휴무",budget:"HK$50~90 (약 ₩9,500~17,100)",addr:"Gage St, Central",warn:"",days:[2],meal:"카페",menu:"카페·디저트",ko:"란퐁유엔 본점",local:"蘭芳園",pron:"란퐁윤",area:"센트럴·소호",why:"스타킹 밀크티·프렌치토스트.",access:"소호 도보권",q:"蘭芳園 Lan Fong Yuen Central Hong Kong",closed:"일요일 휴무(첨부)"},
 {id:"r11",hours:"매일 08:00~18:00",budget:"HK$60~100 (약 ₩11,400~19,000)",addr:"26 Upper Lascar Row, Sheung Wan",warn:"",days:[2],meal:"카페",menu:"카페·디저트",ko:"하프웨이 커피",local:"",pron:"",area:"성완·소호",why:"앤티크 찻잔 감성 카페.",access:"성완·소호",q:"Halfway Coffee Sheung Wan Hong Kong"},
 {id:"r12",hours:"매일 08:00~21:00",budget:"HK$30~70 (약 ₩5,700~13,300)",addr:"5 Staunton St, Central",warn:"",days:[2],meal:"카페",menu:"카페·디저트",ko:"베이크하우스",local:"",pron:"",area:"홍콩섬",why:"사워도우 에그타르트.",access:"지점 확인 필요",q:"Bakehouse Hong Kong"},
 {id:"r13",hours:"월~토 12:30~22:30 / 일 휴무",budget:"HK$70~110 (약 ₩13,300~20,900)",addr:"21 Gough St, Central",warn:"12:30에 엽니다. 12:00에 점심을 시작하면 다른 후보를 고르세요.",days:[2],meal:"점심",menu:"면·고기",ko:"카우키",local:"九記牛腩",pron:"까우께이 응아우람",area:"센트럴·소호",why:"소고기 양지·카레 국수.",access:"센트럴·소호",q:"九記牛腩 Kau Kee Restaurant Central Hong Kong",closed:"일요일 휴무·현금 전용(첨부)",wait:1,main:1},
 {id:"r14",hours:"매일 11:00~21:30",budget:"HK$50~80 (약 ₩9,500~15,200)",addr:"98 Wellington St, Central",warn:"",days:[2],meal:"점심",menu:"완탕면·죽",ko:"침차이키",local:"沾仔記",pron:"찜짜이께이",area:"센트럴",why:"통새우 완탕면·삼보 면.",access:"센트럴",q:"沾仔記 Tsim Chai Kee Noodle Central Hong Kong"},
 {id:"r15",hours:"매일 07:00~22:00",budget:"HK$200~350 (약 ₩38,000~66,500)",addr:"24-26 Stanley St, Central",warn:"",days:[2],meal:"점심",menu:"딤섬",ko:"록예딤섬",local:"陸羽茶室",pron:"룩위 차삿",area:"센트럴",why:"고풍스러운 전통 얌차 딤섬 노포.",access:"센트럴",q:"陸羽茶室 Luk Yu Tea House Central Hong Kong"},
 {id:"r16",hours:"매일 06:00~24:00",budget:"HK$100~180 (약 ₩19,000~34,200)",addr:"249-253 Des Voeux Rd Central, Sheung Wan",warn:"",days:[2],meal:"점심",menu:"딤섬",ko:"린흥 티하우스(대안)",local:"蓮香樓",pron:"린힝라우",area:"센트럴·성완",why:"점심 대안 딤섬.",access:"센트럴·성완",q:"蓮香樓 Lin Heung Tea House Central Hong Kong"},
 {id:"r17",hours:"월~금 08:30~19:00 / 토·일 08:30~20:00",budget:"HK$45~70 (약 ₩8,550~13,300)",addr:"1 Davis St, Kennedy Town",warn:"",days:[2],meal:"카페",menu:"카페·디저트",ko:"% 아라비카 케네디 타운점",local:"% ARABICA",pron:"",area:"케네디 타운",why:"해변 스페셜티 커피(케네디 타운 선택 일정).",access:"신해방 해변 산책로 인근",q:"% Arabica Kennedy Town Hong Kong"},
 {id:"r18",hours:"매일 10:00~20:30",budget:"HK$90~150 (약 ₩17,100~28,500)",addr:"34-38 Stanley St, Central",warn:"20:30에 닫습니다.",days:[2],meal:"저녁",menu:"거위구이",ko:"얏록 (대안)",local:"一樂燒鵝",pron:"얏록 시우응오",area:"센트럴",why:"로스트 미트 덮밥.",access:"센트럴",q:"一樂燒鵝 Yat Lok Central Hong Kong",wait:1,main:1},
 {id:"r19",hours:"월~금 12:00~14:30, 18:00~23:00 / 토·일 11:30~14:30, 18:00~22:00",budget:"HK$300~500 (약 ₩57,000~95,000)",addr:"1/F Shun Ho Tower, 24-30 Ice House St, Central",warn:"",days:[2],meal:"저녁",menu:"스페인식",ko:"올레 스페인 레스토랑",local:"",pron:"",area:"센트럴",why:"분위기 좋은 스페인 요리(첨부 기재).",access:"센트럴 Ice House St",q:"Ole Spanish Restaurant Central Hong Kong"},
 {id:"r20",hours:"매일 11:00~21:30",budget:"HK$50~80 (약 ₩9,500~15,200)",addr:"98 Wellington St, Central",warn:"",days:[2],meal:"저녁",menu:"완탕면·죽",ko:"침차이키 (대안)",local:"沾仔記",pron:"찜짜이께이",area:"센트럴",why:"하산 후 가볍게 완탕면.",access:"센트럴",q:"沾仔記 Tsim Chai Kee Noodle Central Hong Kong"},
 {id:"r21",hours:"화~일 07:00~15:00 / 월 휴무",budget:"HK$50~80 (약 ₩9,500~15,200)",addr:"5 Shepherd St, Tai Hang",warn:"",days:[3],meal:"조식",menu:"면·토스트",ko:"빙키",local:"炳記茶檔",pron:"벵께이 차동",area:"타이항",why:"야외 차찬텡 노포(돼지고기 라면·밀크티).",access:"숙소에서 도보 또는 트램/MTR",q:"Bing Kee Cha Dong Tai Hang Hong Kong",main:1},
 {id:"r22",hours:"매일 11:00~22:00",budget:"HK$80~130 (약 ₩15,200~24,700)",addr:"7 Heard St, Wan Chai",warn:"11:00에 열어 아침 식사로는 이용할 수 없습니다.",days:[3],meal:"조식",menu:"완탕면·죽",ko:"Trusty Congee King",local:"靠得住粥麵小館",pron:"콕닥쥬 쭉민 시우꾼",area:"완차이",why:"진한 생선 육수 콘지.",access:"완차이",q:"靠得住粥麵小館 Trusty Congee King Wan Chai Hong Kong"},
 {id:"r23",hours:"매일 16:30~23:00",budget:"HK$150~250 (약 ₩28,500~47,500)",addr:"1A-1C Sham Shui Po Building, Sham Shui Po",warn:"",days:[3],meal:"저녁",menu:"현지 야식",ko:"오이만상",local:"愛文生",pron:"오이만쌍",area:"삼수이포",why:"야외 다이파이동, 블랙페퍼 소고기 감자볶음.",access:"MTR 삼수이포역",q:"愛文生 Oi Man Sang Sham Shui Po Hong Kong",main:1},
 {id:"r24",hours:"매일 13:30~15:30, 17:30~24:00",budget:"HK$80~150 (약 ₩15,200~28,500)",addr:"15 Temple St, Yau Ma Tei",warn:"",days:[3],meal:"저녁",menu:"현지 야식",ko:"힝키 레스토랑",local:"興記菜館",pron:"힝께이 초이꾼",area:"야우마테이",why:"숯불 뽀짜이판·굴전.",access:"야우마테이",q:"興記菜館 Hing Kee Restaurant Yau Ma Tei Hong Kong"},
 {id:"r25",hours:"토~화 11:00~14:30, 17:00~23:30 (일 17:00~23:30만) / 수~금 11:00~14:30, 16:00~23:30",budget:"HK$150~300 (약 ₩28,500~57,000)",addr:"29-39 Woosung St, Yau Ma Tei",warn:"",days:[3],meal:"저녁",menu:"해산물",ko:"Wing Fat Seafood",local:"榮發海鮮酒家",pron:"웡팟 호이쎈 자우까",area:"야우마테이",why:"로컬 해산물·광둥 요리(첨부 기재).",access:"MTR 야우마테이·조던역 인근",q:"榮發海鮮酒家 Wing Fat Seafood Restaurant Hong Kong"},
 {id:"r26",hours:"매일 08:00~21:30",budget:"HK$80~130 (약 ₩15,200~24,700)",addr:"9-11 Fuk Wing St, Sham Shui Po",warn:"",days:[3],meal:"저녁",menu:"딤섬",ko:"팀호완 삼수이포 본점",local:"添好運",pron:"팀호원",area:"삼수이포",why:"차슈바오. 야식 대안.",access:"삼수이포",q:"添好運 Tim Ho Wan Sham Shui Po Hong Kong",wait:1},
 {id:"r27",hours:"매일 09:30~21:00",budget:"MOP 70~110 (약 ₩12,950~20,350)",addr:"17 Senado Square",warn:"",days:[4],meal:"점심",menu:"면·죽",ko:"웡치케이",local:"黃枝記",pron:"웡찌께이",area:"세나도 광장",why:"새우알 비빔면·완탕면.",access:"세나도 광장",q:"黃枝記 Wong Chi Kei Senado Square Macau",main:1},
 {id:"r28",hours:"매일 10:00~19:00",budget:"MOP 40~70 (약 ₩7,400~12,950)",addr:"15 Patio da Palha",warn:"",days:[4],meal:"점심",menu:"카페·디저트",ko:"세이키 카페",local:"",pron:"",area:"성바울 인근",why:"숯불 밀크티·땅콩버터 토스트.",access:"성바울 성당 인근",q:"Sei Kee Cafe 15 Patio da Palha Macau",closed:"첨부에는 화요일 휴무 기재, 구글 지도는 매일 영업 표시"},
 {id:"r29",hours:"월·화·목·금 08:30~16:30 / 토·일 10:00~18:00 / 수 휴무",budget:"MOP 20~60 (약 ₩3,700~11,100)",addr:"66 Patio do Cmte. Mata e Oliveira",warn:"구글 지도 리뷰에 에그타르트 MOP11 언급이 있습니다.",days:[4],meal:"점심",menu:"에그타르트",ko:"마가렛 카페 이 나타",local:"瑪嘉烈蛋撻",pron:"마까릿 단탓",area:"세나도 광장 인근",why:"에그타르트.",access:"세나도 광장 인근",q:"Margaret's Cafe e Nata Macau",closed:"수요일 휴무(첨부) — 12/27은 해당 없음"},
 {id:"r30",hours:"구글 지도에 영업시간 표시 없음",budget:"MOP 20~50 (약 ₩3,700~9,250)",addr:"598 Av. da Praia Grande",warn:"방문 전 영업 여부를 확인하세요.",days:[4],meal:"점심",menu:"에그타르트",ko:"만테이가리아 마카오",local:"",pron:"",area:"마카오 반도",why:"리스본 스타일 진한 에그타르트.",access:"Av. da Praia Grande",q:"Manteigaria Macau"},
 {id:"r31",hours:"매일 07:00~21:00",budget:"MOP 20~50 (약 ₩3,700~9,250)",addr:"1 R. do Tassara, Coloane",warn:"",days:[4],meal:"간식",menu:"에그타르트",ko:"로드 스토우즈 본점 (콜로안·선택)",local:"安德魯餅店",pron:"온덕로우 벵딤",area:"콜로안",why:"원조 포르투갈 에그타르트. 콜로안 선택 일정을 할 때만.",access:"콜로안 빌리지",q:"Lord Stow's Bakery Coloane Macau",main:0},
 {id:"r32",hours:"매일 09:00~18:30",budget:"MOP 60~100 (약 ₩11,100~18,500)",addr:"R. Correia da Silva, Taipa",warn:"",days:[4],meal:"저녁",menu:"현지식",ko:"타이레이로이케이",local:"大利來記",pron:"다이레이로이께이",area:"타이파 빌리지",why:"원조 주빠빠오(돼지갈비 버거).",access:"타이파 빌리지",q:"大利來記 Tai Lei Loi Kei Taipa Macau",main:1},
 {id:"r33",hours:"금~수 07:30~22:00 / 목 휴무",budget:"HK$60~90 (약 ₩11,400~17,100)",addr:"47 Parkes St, Jordan",warn:"",days:[5],meal:"조식",menu:"면·토스트",ko:"호주우유공사",local:"澳洲牛奶公司",pron:"오우쩌우 응아우나이 꽁시",area:"조던",why:"스크램블 에그 토스트 세트.",access:"MTR 조던역",q:"澳洲牛奶公司 Australia Dairy Company Jordan Hong Kong",closed:"목요일 휴무(첨부) — 12/28 월요일은 해당 없음",wait:1,main:1},
 {id:"r34",hours:"수~월 07:00~15:00 / 화 휴무",budget:"HK$40~70 (약 ₩7,600~13,300)",addr:"123A Fa Yuen St 3/F 熟食中心, Mong Kok",warn:"",days:[5],meal:"조식",menu:"완탕면·죽",ko:"무이키 콘지",local:"梅記生滾粥品",pron:"무이께이 쌩군쭉판",area:"몽콕",why:"40년 전통 생선·고기죽.",access:"몽콕",q:"梅記生滾粥品 Mui Kee Congee Mong Kok Hong Kong"},
 {id:"r35",hours:"매일 09:00~23:00",budget:"HK$70~120 (약 ₩13,300~22,800)",addr:"209A Tung Choi St, Prince Edward",warn:"",days:[5],meal:"점심",menu:"딤섬",ko:"원 딤섬",local:"一點心",pron:"얏딤삼",area:"프린스에드워드",why:"새우 하가우·망고 롤.",access:"MTR 프린스에드워드역",q:"一點心 One Dim Sum Prince Edward Hong Kong",wait:1,main:1},
 {id:"r36",hours:"매일 08:00~21:30",budget:"HK$80~130 (약 ₩15,200~24,700)",addr:"9-11 Fuk Wing St, Sham Shui Po",warn:"",days:[5],meal:"점심",menu:"딤섬",ko:"팀호완 삼수이포 본점",local:"添好運",pron:"팀호원",area:"삼수이포",why:"차슈바오(점심 대안).",access:"삼수이포역",q:"添好運 Tim Ho Wan Sham Shui Po Hong Kong",wait:1},
 {id:"r37",hours:"매일 06:30~22:00",budget:"HK$50~80 (약 ₩9,500~15,200)",addr:"45-47 Bute St, Mong Kok",warn:"",days:[5],meal:"카페",menu:"카페·디저트",ko:"깜와 카페",local:"金華冰廳",pron:"깜와 벵텡",area:"몽콕",why:"파인애플 번(뽀로야우)+밀크티.",access:"몽콕",q:"金華冰廳 Kam Wah Cafe Mong Kok Hong Kong"},
 {id:"r38",hours:"매일 12:00~익일 00:30",budget:"HK$60~100 (약 ₩11,400~19,000)",addr:"51 Parkes St, Jordan",warn:"",days:[5],meal:"저녁",menu:"완탕면·죽",ko:"막만키 누들샵",local:"麥文記麵家",pron:"막만께이 민까",area:"조던",why:"통새우 완탕면·돼지족발 조림. 템플스트리트와 같은 구역입니다.",access:"MTR 조던역",q:"麥文記麵家 Mak Man Kee Noodle Shop Jordan Hong Kong",main:1}
],

/* ---------- 현지어 한마디 (광둥어) ---------- */
phrases: [
 {c:"식당",ko:"안녕하세요",l:"你好",p:"네이 호우"},
 {c:"식당",ko:"한 명이에요",l:"一個人",p:"얏 꼬 얀"},
 {c:"식당",ko:"메뉴판 주세요",l:"唔該畀個餐牌我",p:"음꼬이 뻬이 꼬 찬파이 응오"},
 {c:"식당",ko:"이거 주세요",l:"我要呢個",p:"응오 이우 니 꼬"},
 {c:"식당",ko:"완탕면 하나 주세요",l:"唔該一碗雲吞麵",p:"음꼬이 얏 원 완탄민"},
 {c:"식당",ko:"계산해 주세요",l:"唔該埋單",p:"음꼬이 마이딴"},
 {c:"식당",ko:"포장해 주세요",l:"唔該打包",p:"음꼬이 다빠우"},
 {c:"식당",ko:"맵게 하지 말아 주세요",l:"唔要辣",p:"음 이우 랏"},
 {c:"식당",ko:"카드 되나요?",l:"可唔可以用信用卡？",p:"호 음 호이 용 쏜융카"},
 {c:"식당",ko:"현금만 받나요?",l:"淨係收現金？",p:"쩽하이 사우 힌깜"},
 {c:"숙소",ko:"체크인하려고요",l:"我想入住",p:"응오 쾽 얍쥬"},
 {c:"숙소",ko:"짐을 맡길 수 있나요?",l:"可唔可以寄存行李？",p:"호 음 호이 께이췬 항레이"},
 {c:"숙소",ko:"체크아웃하려고요",l:"我想退房",p:"응오 쾽 퇘이퐁"},
 {c:"숙소",ko:"와이파이 비밀번호가 뭐예요?",l:"WiFi 密碼係乜嘢？",p:"와이파이 맛마 하이 맛예"},
 {c:"교통",ko:"이 버스는 센트럴에 가나요?",l:"呢架車去唔去中環？",p:"니 까 체 호이 음 호이 쭝완"},
 {c:"교통",ko:"어디서 내려요?",l:"喺邊度落車？",p:"하이 빈도 록체"},
 {c:"교통",ko:"공항철도 승강장이 어디예요?",l:"機場快線月台喺邊度？",p:"께이청 파이신 윳토이 하이 빈도"},
 {c:"교통",ko:"옥토퍼스 카드를 충전하고 싶어요",l:"我想增值八達通",p:"응오 쾽 짱직 빳닷통"},
 {c:"교통",ko:"마카오 가는 부두는 어디예요?",l:"去澳門嘅碼頭喺邊度？",p:"호이 오문 께 마타우 하이 빈도"},
 {c:"교통",ko:"여기서 세워 주세요",l:"喺呢度停",p:"하이 니도 팅"},
 {c:"쇼핑",ko:"얼마예요?",l:"幾多錢？",p:"께이도 친"},
 {c:"쇼핑",ko:"좀 깎아 주실 수 있나요?",l:"平啲得唔得？",p:"펭디 닥 음 닥"},
 {c:"쇼핑",ko:"봉투는 필요 없어요",l:"唔使袋",p:"음 사이 도이"},
 {c:"쇼핑",ko:"입어 봐도 되나요?",l:"可唔可以試穿？",p:"호 음 호이 씨췬"},
 {c:"도움",ko:"도와주세요",l:"唔該幫我",p:"음꼬이 봉 응오"},
 {c:"도움",ko:"영어 할 수 있어요?",l:"你識唔識講英文？",p:"네이 식 음 식 꽁 잉만"},
 {c:"도움",ko:"길을 잃었어요",l:"我蕩失路",p:"응오 동삿 로우"},
 {c:"도움",ko:"경찰을 불러 주세요",l:"唔該叫警察",p:"음꼬이 끼우 깽찻"},
 {c:"도움",ko:"병원에 가야 해요",l:"我要睇醫生",p:"응오 이우 타이 이쌩"},
 {c:"도움",ko:"여권을 잃어버렸어요",l:"我唔見咗護照",p:"응오 음 낀초 우찌우"}
],

/* ---------- 날짜별 일정 ---------- */
/* kind: must 필수 / opt 선택 / meal 식사 / move 이동 / flight 항공 / rest 휴식·절차 */
days: [
{ title:"도착과 크리스마스이브 하버 야경", area:"인천 → 홍콩 → 코즈웨이베이·침사추이", wxPlace:"hotel",
  desc:"오전 인천에서 출발해 오후에 홍콩에 도착하고, 숙소 체크인 뒤 코즈웨이베이에서 저녁을 먹고 침사추이 프롬나드에서 야경을 봅니다. 도착일이라 이동은 MTR 위주로 짧게 잡았습니다.",
  mode:"항공 → 공항철도(AEL) → MTR. 입국 심사·수하물에 60분, 체크인에 30분 여유를 잡았습니다(계획상 추정).",
  alts:["야경 인파가 너무 많으면 침사추이 대신 센트럴 하버프론트(홍콩섬 쪽)로 대체하세요.","비가 오면 프롬나드는 20~30분만 보고 호텔로 일찍 복귀하세요.","입국이 지연되면 저녁을 숙소 인근 식당 한 곳으로 줄이세요."],
  extras:[{place:"침사추이 간식(청흥키·마미 팬케이크)",win:"21:00~22:00",add:"추가 이동 0분(같은 구역)",stay:"20분"}],
  events:[
  {k:"rest",title:"인천공항 T2 도착·수속",place:"icn",s:"10:35",e:"13:05",stz:"+09:00",etz:"+09:00",tzn:"한국시간",note:"출발 3시간 전 도착 가정(권장 시각은 항공사 안내 확인).",conf:"plan"},
  {k:"flight",title:"KE2005 인천 → 홍콩",place:"icn",s:"13:35",e:"16:50",stz:"+09:00",etz:"+08:00",tzn:"출발 한국시간·도착 홍콩시간",note:"비행시간 약 4시간 15분(시차 1시간 반영). 인천 T2 출발, 홍콩 T1 도착. 탑승구는 확인 필요.",conf:"ok"},
  {k:"rest",title:"홍콩공항 T1 입국 심사·수하물",place:"hkg",s:"16:50",e:"17:50",note:"계획상 60분 가정. 수하물 대기에 따라 달라집니다.",conf:"plan"},
  {k:"move",by:"공항철도(AEL) 홍콩역 약 24분 → 센트럴역에서 MTR 아일랜드선 포트리스 힐역 약 10분",min:55,src:"첨부 기재 + 환승·도보 추정"},
  {k:"must",title:"호텔 체크인",place:"hotel",s:"18:45",e:"19:15",why:"첫 숙소에 짐을 두고 체크인합니다.",todo:["i셀렉트룸 체크인 (14:00부터 가능)"],stay:30,cost:"예약 결제 완료분(₩916,301 / 4박)",conf:"ok"},
  {k:"move",by:"MTR 아일랜드선 포트리스 힐 → 코즈웨이베이 약 5분",min:10,src:"첨부(아일랜드선 ~10분) 기재"},
  {k:"meal",meal:"저녁",title:"코즈웨이베이 저녁",place:"hhk",s:"19:30",e:"20:30",slot:"d1-dinner",ids:["r1","r2","r3"],note:"대기가 길면 같은 구역 대안이나 침사추이(막스 누들)로 이동하세요."},
  {k:"move",by:"MTR 아일랜드선 → 애드미럴티 환승 → 췬완선 침사추이역",min:30,src:"추정"},
  {k:"must",title:"크리스마스이브 하버 야경",place:"tstp",s:"21:00",e:"22:00",slot:"d1-night"},
  {k:"move",by:"MTR 침사추이 → 애드미럴티 환승 → 아일랜드선 포트리스 힐역",min:35,src:"추정"},
  {k:"rest",title:"숙소 복귀·휴식",place:"hotel",s:"22:30",e:"23:00",conf:"plan"}
]},
{ title:"홍콩섬 올드타운·소호와 피크 크리스마스 야경", routeMode:"w", area:"성완, 소호, 센트럴, 피크", wxPlace:"man_mo",
  desc:"성완에서 아침을 먹고 만모사원 → 소호 벽화 → 에스컬레이터를 걸어서 잇는 홍콩섬 도보 일정입니다. 오후에는 케네디 타운을 가볍게 보고(선택), 오후 4시에 피크트램을 타서 일몰과 야경을 봅니다.",
  mode:"MTR 아일랜드선 + 도보 + 피크트램 + 15번 버스. 12/25는 공휴일이라 식당·시설 영업시간을 사전에 확인하세요.",
  alts:["비가 오면 피크 시간을 늦추고(시야 확인) 타이퀀·실내 카페 중심으로 조정하세요.","피로하면 케네디 타운(선택)을 빼고 숙소에서 쉬다 15:30에 센트럴로 이동하세요.","피크트램 대기가 길면 센트럴에서 15번 버스로 올라가세요(첨부 기재).","식당이 휴무면 같은 구역의 다른 후보를 고르세요."],
  extras:[{place:"하프웨이 커피 (성완·소호)",win:"11:15~12:00",add:"추가 이동 5~10분",stay:"25분"},{place:"베이크하우스 에그타르트",win:"카페 시간대",add:"추가 이동 10분 내외(지점 확인)",stay:"20분"}],
  events:[
  {k:"move",by:"MTR 아일랜드선 포트리스 힐 → 성완역 약 15분",min:15,src:"추정(첨부는 성완·센트럴 ~12분 기재)"},
  {k:"meal",meal:"조식",title:"성완 로컬 아침",place:"sso_x",s:"08:30",e:"09:30",slot:"d2-breakfast",ids:["r9","r8","r10"],note:"조식 불포함 숙소이므로 외부 식사입니다. 첨부의 상기콘지는 12/25 휴무, 딤섬스퀘어는 10:00 오픈이라 아침 후보에서 뺐습니다.",pl:"man_mo"},
  {k:"must",title:"만모사원",place:"man_mo",s:"09:30",e:"10:10"},
  {k:"move",by:"도보 약 5분",min:5,src:"첨부(3~7분) 기재"},
  {k:"must",title:"소호 벽화거리",place:"graham",s:"10:15",e:"10:40"},
  {k:"move",by:"도보 약 5분",min:5,src:"첨부 기재"},
  {k:"must",title:"미드레벨 에스컬레이터",place:"escalator",s:"10:45",e:"11:15"},
  {k:"opt",title:"타이퀀 (선택)",place:"tai_kwun",s:"11:20",e:"12:00",add:"추가 이동 5분, 체류 40분",win:"개방 시간 확인 필요",note:"건너뛰면 이 시간에 카페(란퐁유엔·하프웨이)에서 쉬세요."},
  {k:"meal",meal:"점심",title:"센트럴 점심",place:"sso_x",s:"12:00",e:"13:30",slot:"d2-lunch",ids:["r13","r14","r15","r16"],note:"카우키는 12:30에 열고 현금만 받습니다(첨부 기재). 크리스마스에는 영업시간이 달라질 수 있습니다.",pl:"tai_kwun"},
  {k:"move",by:"MTR 센트럴 → 케네디 타운역 약 10분 + 도보",min:20,src:"첨부(~10분) + 도보 추정"},
  {k:"opt",title:"케네디 타운 가볍게 둘러보기 (선택)",place:"kennedy",s:"14:00",e:"15:40",add:"추가 이동 왕복 약 30분, 체류 약 100분",win:"낮 시간(14:00~15:40)",note:"농구장 포토스팟 → 신해방 산책로 → % 아라비카(해변 커피)."},
  {k:"move",by:"MTR 케네디 타운 → 센트럴역 약 12분 → 가든로드 피크트램 승강장 도보",min:20,src:"첨부 기재 + 도보 추정"},
  {k:"must",title:"빅토리아 피크 (피크트램·일몰·야경)",place:"peak",s:"16:00",e:"18:30",note:"일몰 시각은 날씨 카드를 확인하세요.",slot:"d2-peak"},
  {k:"move",by:"15번 버스로 센트럴 하산 약 40분(추정)",min:40,src:"첨부(15번 버스) 기재, 소요시간은 추정"},
  {k:"meal",meal:"저녁",title:"센트럴 저녁",place:"sso_x",s:"19:15",e:"20:15",slot:"d2-dinner",ids:["r18","r19","r20"],pl:"lkf"},
  {k:"opt",title:"란콰이퐁 산책 (선택)",place:"lkf",s:"20:15",e:"21:00",add:"추가 이동 5분, 체류 45분",win:"저녁(인파 주의)"},
  {k:"move",by:"MTR 센트럴 → 포트리스 힐역 약 15분",min:15,src:"추정"},
  {k:"rest",title:"숙소 복귀",place:"hotel",s:"21:30",e:"22:00",conf:"plan"}
]},
{ title:"익청빌딩·드래곤스백과 남부 해안", area:"타이항, 타이쿠, 드래곤스백, 스탠리", wxPlace:"dragon",
  desc:"차찬텡 아침 → 익청빌딩 → 드래곤스백 해안 능선을 걷는 가장 활동량이 많은 날입니다. 스탠리는 체력에 따라 선택하고, 저녁은 구룡반도 야식으로 마무리합니다.",
  mode:"MTR + 9번 버스 + 도보. 12/26은 공휴일 가능성이 있어 식당·버스 시간표를 확인하세요(확인 필요).",
  alts:["비·강풍·피로 시 드래곤스백을 생략하고 익청빌딩 후 코즈웨이베이·타이항 카페로 대체하세요(후보 미조사).","스탠리(선택)를 빼면 빅웨이브베이에서 버스+MTR로 숙소에 15:30경 돌아와 쉴 수 있습니다.","저녁 체력이 부족하면 야식 투어를 호텔 인근 식사로 줄이세요."],
  extras:[{place:"스탠리 해변 노천 펍·카페 휴식",win:"15:00~16:00",add:"스탠리 선택 일정에 포함(체류 +40분)",stay:"40분"}],
  events:[
  {k:"meal",meal:"조식",title:"타이항·완차이 아침",place:"hotel",s:"08:30",e:"09:20",slot:"d3-breakfast",ids:["r21"],note:"빙키는 토요일 07:00부터 영업합니다. 완차이 Trusty Congee King은 11:00 오픈이라 뺐습니다.",pl:"hotel"},
  {k:"move",by:"MTR 아일랜드선 → 타이쿠역 B출구 도보 3분",min:20,src:"첨부 기재 + 이동 추정"},
  {k:"must",title:"익청빌딩",place:"yick",s:"09:40",e:"10:20"},
  {k:"move",by:"MTR 타이쿠 → 샤우케이완역 A3출구 → 9번 버스(도착지 확인 필요)",min:40,src:"첨부 기재, 버스 배차는 추정"},
  {k:"must",title:"드래곤스백 능선 트레킹",place:"dragon",s:"11:00",e:"14:00",note:"빅웨이브베이로 하산합니다. 중간 보급이 적으니 물·간식을 챙기세요."},
  {k:"must",title:"빅웨이브베이 휴식·점심",place:"bwb",s:"14:00",e:"14:45",note:"점심 후보는 조사하지 않았습니다. 현지 식당에서 직접 고르세요.",conf:"check"},
  {k:"move",by:"택시 약 15분(스탠리) 또는 9번+14번 버스 환승",min:20,src:"첨부 기재"},
  {k:"opt",title:"스탠리 마켓·블레이크 부두 (선택)",place:"stanley",s:"15:00",e:"16:30",add:"추가 이동 약 40분 이상(귀가 경로 길어짐), 체류 90분",win:"15:00~16:30(일몰 전)",note:"체력에 따라 생략하세요."},
  {k:"move",by:"260번 급행버스 센트럴행 약 45분 → MTR 아일랜드선 포트리스 힐",min:80,src:"첨부(~45분) + MTR 추정. 스탠리 생략 시 9번 버스+MTR로 약 60분"},
  {k:"rest",title:"숙소 복귀·휴식·샤워",place:"hotel",s:"17:45",e:"19:00",conf:"plan"},
  {k:"move",by:"MTR 아일랜드선 → 애드미럴티 환승 → 췬완선 삼수이포역",min:35,src:"추정"},
  {k:"meal",meal:"저녁",title:"구룡 로컬 야식",place:"sso",s:"19:45",e:"21:00",slot:"d3-dinner",ids:["r23","r24","r25","r26"],note:"위치 미확인 후보(Wing Fat)는 방문 전 지도에서 확인하세요."},
  {k:"move",by:"MTR 췬완선 → 아일랜드선 환승 → 포트리스 힐역",min:40,src:"첨부 기재 + 추정"},
  {k:"rest",title:"숙소 복귀",place:"hotel",s:"21:45",e:"22:15",conf:"plan"}
]},
{ title:"마카오 당일치기", routeMode:"w", area:"마카오 반도 → 타이파·코타이 → 홍콩", wxPlace:"senado",
  desc:"성완에서 페리로 마카오에 가서 역사지구를 걷고, 오후에는 타이파 빌리지와 코타이 야경을 보고 돌아옵니다. 콜로안은 선택 일정으로 두었습니다.",
  mode:"MTR → 터보젯 페리(약 1시간) → 마카오 시내버스·도보. 여권 필수. 마카오는 통화(MOP)가 다르지만 HKD도 쓰이는 곳이 많습니다(확인 필요).",
  alts:["비가 오면 콜로안(선택)을 빼고 타이파 빌리지의 실내·카페 중심으로 쓰세요.","페리 막차·시간표가 불확실하면 타이파 출발을 18:30으로 앞당기세요.","피로하면 코타이 야경을 짧게 보고 일찍 복귀하세요."],
  extras:[{place:"만테이가리아 에그타르트",win:"점심~오후",add:"추가 이동 10분 내외(위치 확인)",stay:"20분"}],
  events:[
  {k:"move",by:"MTR 아일랜드선 포트리스 힐 → 성완역 약 15분",min:15,src:"첨부 기재"},
  {k:"rest",title:"페리터미널 승선 수속·출경",place:"macau_hk",s:"08:15",e:"09:00",note:"여권 지참. 승선 시간은 시간표에 맞춰 조정하세요. 예약 필요 여부 확인.",conf:"check"},
  {k:"move",by:"터보젯 고속페리 약 1시간 + 마카오 입경",min:75,src:"첨부(~1시간) 기재, 입경 시간은 추정"},
  {k:"move",by:"마카오 시내버스·택시로 세나도 광장(노선·시간 확인 필요)",min:30,src:"추정(확인 필요)"},
  {k:"must",title:"세나도 광장",place:"senado",s:"10:30",e:"11:00"},
  {k:"must",title:"육포거리·세인트 폴 성당 유적",place:"st_paul",s:"11:00",e:"11:50",note:"육포·아몬드 쿠키 시식 거리(Rua de São Paulo)를 지나 유적으로 갑니다."},
  {k:"must",title:"연애 골목",place:"paixao",s:"11:50",e:"12:15"},
  {k:"meal",meal:"점심",title:"마카오 반도 점심·디저트",place:"senado",s:"12:15",e:"13:30",slot:"d4-lunch",ids:["r27","r28","r29","r30"],note:"일요일은 정상 영업이라고 첨부에 적혀 있으나 방문 전 확인하세요."},
  {k:"move",by:"시내버스(15·21A·26A) 또는 택시로 타이파 이동",min:45,src:"첨부(버스·택시) 기재, 시간은 추정"},
  {k:"opt",title:"콜로안 빌리지·성당 (선택)",place:"coloane",s:"14:00",e:"16:30",add:"추가 이동 왕복 약 70분, 체류 90분(26A 약 35분)",win:"14:00~16:30. 선택 시 타이파 빌리지 시간이 단축됩니다.",note:"선택하면 아래 타이파 빌리지를 16:30부터 보세요."},
  {k:"must",title:"타이파 빌리지 (쿤하 거리)",place:"taipa",s:"14:30",e:"16:30",note:"콜로안을 선택했다면 16:30~17:30으로 단축하세요."},
  {k:"meal",meal:"저녁",title:"타이파 이른 저녁",place:"taipa",s:"16:30",e:"17:30",slot:"d4-dinner",ids:["r32"],note:"후보가 1곳입니다. 줄이 길면 쿤하 거리 주변 다른 식당을 현지에서 고르세요(후보 미조사)."},
  {k:"must",title:"코타이 스트립 야경",place:"cotai",s:"17:30",e:"19:00"},
  {k:"move",by:"타이파 페리터미널로 이동",min:30,src:"추정"},
  {k:"must",title:"타이파 페리터미널 → 성완",place:"taipa_ferry",s:"19:30",e:"20:30",note:"출항 시각은 시간표 확인 후 확정하세요.",conf:"check"},
  {k:"move",by:"MTR 성완 → 포트리스 힐역 약 15분 + 입경",min:45,src:"첨부(~15분) + 입경 추정"},
  {k:"rest",title:"숙소 복귀",place:"hotel",s:"21:30",e:"22:00",conf:"plan"}
]},
{ title:"구룡 포토투어·몽콕·마지막 야시장과 공항 이동", area:"초이홍, 몽콕, 조던, 공항", wxPlace:"mongkok",
  desc:"체크아웃 후 짐을 호텔에 맡기고 구룡 반도를 돕니다. 초이홍·핑섹 포토투어, 딤섬 점심, 몽콕 시장, 템플스트리트 순서입니다. 저녁 후 호텔에서 짐을 찾아 AEL로 공항에 갑니다.",
  mode:"MTR 중심. 밤 비행기이므로 오후 8시 이후 이동에는 여유를 두고, 호텔 출발은 21:00로 고정하세요.",
  alts:["비가 오면 초이홍·핑섹(야외 포토)을 줄이고 몽콕 실내 상점과 딤섬 중심으로 쓰세요.","피로하면 핑섹 아파트(선택)를 빼세요.","교통 지연 시 템플스트리트를 줄이고 막만키 완탕면만 먹은 뒤 호텔로 돌아오세요."],
  extras:[{place:"깜와 카페 간식(몽콕 일정에 포함)",win:"15:30~16:00",add:"추가 이동 5분",stay:"30분"}],
  events:[
  {k:"rest",title:"체크아웃(11:00까지)·짐 보관",place:"hotel",s:"08:30",e:"08:55",why:"짐을 호텔에 맡기고 가볍게 출발합니다.",todo:["체크아웃","컨시어지 짐 보관 확인(21:00 이후 수령)"],stay:25,conf:"check",note:"체크아웃은 11:00까지입니다. 체크아웃 후 짐 보관이 가능한지는 호텔에 확인하세요."},
  {k:"move",by:"MTR 포트리스 힐 → 조던역 약 25분",min:25,src:"첨부 기재"},
  {k:"meal",meal:"조식",title:"조던·몽콕 아침",place:"hotel",s:"09:15",e:"09:55",slot:"d5-breakfast",ids:["r33","r34"],note:"조식 불포함 숙소이므로 외부 식사입니다.",pl:"mongkok"},
  {k:"move",by:"MTR 췬완선 → 프린스에드워드 환승 → 쿤통선 초이홍역(C4)",min:30,src:"추정"},
  {k:"must",title:"초이홍 아파트",place:"choi_hung",s:"10:25",e:"11:05"},
  {k:"opt",title:"핑섹 아파트 (선택)",place:"ping_shek",s:"11:10",e:"11:50",add:"추가 이동 도보 5분, 체류 40분",win:"낮 시간(채광)"},
  {k:"move",by:"MTR 쿤통선 프린스에드워드역(또는 삼수이포역)",min:20,src:"첨부 기재 + 추정"},
  {k:"meal",meal:"점심",title:"구룡 딤섬 점심",place:"mongkok",s:"12:15",e:"13:30",slot:"d5-lunch",ids:["r35","r36"],note:"대기 시간이 길면 같은 구역의 다른 딤섬집을 이용하세요."},
  {k:"must",title:"몽콕 시장 거리·기념품·디저트",place:"mongkok",s:"13:30",e:"16:30",slot:"d5-mk",note:"깜와 카페에서 파인애플 번과 밀크티 간식을 하세요."},
  {k:"move",by:"MTR 몽콕 → 조던역(또는 도보)",min:15,src:"추정"},
  {k:"must",title:"템플스트리트 야시장·마지막 저녁",place:"temple",s:"16:45",e:"20:00",slot:"d5-night"},
  {k:"meal",meal:"저녁",title:"완탕면 저녁",place:"temple",s:"18:15",e:"19:00",slot:"d5-dinner",ids:["r38"],note:"야시장 일정 안에서 식사합니다."},
  {k:"move",by:"MTR 조던역 → 포트리스 힐역 약 20분",min:30,src:"첨부(~20분) 기재 + 여유"},
  {k:"rest",title:"호텔에서 짐 수령",place:"hotel",s:"20:30",e:"21:00",conf:"check"},
  {k:"move",by:"MTR 포트리스 힐 → 센트럴 → 홍콩역 AEL 탑승장 이동",min:30,src:"추정(첨부: 21:00 호텔 출발, 21:30경 AEL)"},
  {k:"move",by:"공항철도(AEL) 홍콩역 → 공항 약 24분",min:24,src:"첨부 기재"},
  {k:"rest",title:"홍콩공항 T1 도착·탑승 수속·출국 심사",place:"hkg",s:"22:00",e:"23:30",note:"체크인 마감·보안 시간은 항공사 안내를 확인하세요. 면세·식사는 이 시간에.",conf:"check"},
  {k:"rest",title:"탑승구 대기",place:"hkg",s:"23:30",e:"+1 00:15",conf:"plan"}
]},
{ title:"귀국", area:"홍콩 → 인천", wxPlace:"hkg",
  desc:"12/28 밤부터 이어지는 귀국일입니다. 00:15 KE2008로 출발해 04:35(한국시간)에 인천 T2에 도착합니다. 귀가는 자택까지 택시를 이용합니다.",
  mode:"항공, 귀가 택시(인천 T2 → 자택).",
  alts:["택시가 잡히지 않으면 인천공항 T2 택시 승강장 안내를 확인하거나 라운지·대합실에서 대기하세요."],
  extras:[],
  events:[
  {k:"flight",title:"KE2008 홍콩 → 인천",place:"hkg",s:"00:15",e:"04:35",stz:"+08:00",etz:"+09:00",tzn:"출발 홍콩시간·도착 한국시간",note:"홍콩 T1 출발, 인천 T2 도착. 탑승구는 확인 필요.",conf:"ok"},
  {k:"rest",title:"인천 T2 도착·입국, 택시 귀가",place:"icn",s:"04:35",e:"06:30",stz:"+09:00",etz:"+09:00",tzn:"한국시간",note:"자택까지 택시를 이용합니다. 요금·소요 시간은 조회하지 않았습니다.",conf:"plan"}
]}
],

/* ---------- 숙소 ---------- */
stays: [{
  id:"hotel",place:"hotel",name:"iclub Fortress Hill Hotel",ko:"iclub 포트리스 힐 호텔",local:"iclub炮台山酒店",pron:"아이클럽 파우토이산 자우딤",
  room:"i셀렉트룸",meals:"조식 불포함",in:"2026-12-24",out:"2026-12-28",price:916301,
  addr:"18號 Merlin St, Causeway Bay, Hong Kong Island, 홍콩",phone:"+852 3963 6300",checkin:"14:00",checkout:"11:00",official:"https://www.google.com/search?q=iclub+Fortress+Hill+Hotel+official",
  note:"주소·전화·체크인/아웃 시각은 사용자가 제공한 정보입니다. 예약 번호는 이 사이트에 넣지 않았습니다."
}],

/* ---------- 항공 ---------- */
flights: [
  {code:"KE2005",from:"인천국제공항 T2",to:"홍콩국제공항 T1",dep:"12/24(목) 13:35 (KST)",arr:"12/24(목) 16:50 (HKT)"},
  {code:"KE2008",from:"홍콩국제공항 T1",to:"인천국제공항 T2",dep:"12/29(화) 00:15 (HKT)",arr:"12/29(화) 04:35 (KST)"}
],
flightPrice: 279000,

/* ---------- 교통·비상 ---------- */
transit: [
  {t:"공항 ↔ 시내 (권장)",d:"공항철도(AEL): 공항~홍콩역 약 24분(첨부 기재). 홍콩역~센트럴역은 환승 연결되며 MTR 아일랜드선으로 포트리스 힐역(약 10분)까지 갑니다.",c:"ok",l:{t:"MTR 공식",u:"https://www.mtr.com.hk/"}},
  {t:"예비 이동편",d:"공항버스·택시는 조사하지 않았습니다. 막차·요금은 공식 사이트에서 확인하세요.",c:"check",l:{t:"홍콩공항 공식",u:"https://www.hongkongairport.com/"}},
  {t:"결제·승차권",d:"옥토퍼스(Octopus) 카드·앱 등 교통카드 사용을 가정했습니다. 충전 방법·잔액 환불 조건은 확인이 필요합니다.",c:"check",l:{t:"MTR 공식",u:"https://www.mtr.com.hk/"}},
  {t:"MTR 막차",d:"노선별 막차는 조사하지 않았습니다. 늦은 귀가(21:30 이후) 전에 앱·역 안내를 확인하세요.",c:"check"},
  {t:"트램·버스",d:"피크트램(센트럴 가든로드), 15번 버스(피크↔센트럴), 9번 버스(샤우케이완→드래곤스백 방면), 260번 급행(스탠리↔센트럴)은 첨부 일정표 기재입니다. 요금·운행시간은 확인이 필요합니다.",c:"check",l:{t:"피크트램",u:"https://www.thepeak.com.hk/"}},
  {t:"마카오 페리",d:"성완(港澳碼頭) ↔ 마카오 터보젯 약 1시간(첨부 기재). 12/27 시간표·막배·예약 필요 여부 확인 필요. 마카오 입경에 여권이 필요합니다.",c:"check",l:{t:"터보젯 공식",u:"https://www.turbojet.com.hk/"}},
  {t:"마카오 시내 교통",d:"시내버스 15·21A·26A번, 택시(첨부 기재). 버스 요금·결제 수단은 확인 필요.",c:"check",l:{t:"마카오 교통국",u:"https://www.dsat.gov.mo/"}}
],
emergency: [
  {t:"홍콩 긴급전화",n:"999",tel:"tel:999",note:"홍콩 현지 단축번호입니다(경찰·소방·구급). 한국에서 걸 때는 국가번호가 필요해 현지에서만 사용하세요.",c:"ok"},
  {t:"마카오 긴급전화",n:"999",tel:"tel:999",note:"마카오 현지 단축번호입니다. 현지에서만 사용하세요.",c:"ok"},
  {t:"외교부 영사콜센터 (24시간)",n:"+82-2-3210-0404",tel:"tel:+82232100404",note:"해외에서는 국제 형식으로 걸어야 합니다.",c:"ok"},
  {t:"주홍콩 대한민국 총영사관",n:"전화번호 확인 필요",tel:"",note:"공식 사이트에서 번호·업무시간을 확인하세요.",c:"check",l:{t:"외교부 재외공관",u:"https://overseas.mofa.go.kr/"}},
  {t:"여행자보험·카드 분실 연락처",n:"미정",tel:"",note:"가입한 보험사·카드사 번호를 직접 저장하세요.",c:"check"}
],

/* ---------- 예약 체크리스트 ---------- */
bookings: [
 {id:"air",done:1,t:"왕복 항공권 (KE2005 / KE2008)",when:"완료",d:"₩279,000. 출발 전 온라인 체크인과 좌석을 확인하세요.",u:"https://www.koreanair.com/"},
 {id:"hotel",done:1,t:"숙소 iclub Fortress Hill Hotel (12/24~12/28)",when:"완료",d:"₩916,301. 체크인 14:00, 체크아웃 11:00.",u:""},
 {id:"ferry",t:"홍콩↔마카오 페리 (12/27 왕복)",when:"지금 바로",d:"일요일·연말이라 원하는 시간이 매진될 수 있습니다. 성완 출발, 타이파 귀환 편을 확인하세요.",u:"https://www.turbojet.com.hk/"},
 {id:"peak",t:"피크트램·스카이테라스 티켓 (12/25)",when:"지금 바로",d:"크리스마스 당일은 대기가 길 수 있습니다. 날짜·시간 지정 여부를 확인하세요.",u:"https://www.thepeak.com.hk/"},
 {id:"insurance",t:"여행자보험 가입",when:"출발 전날까지",d:"드래곤스백 트레킹이 보장되는지 확인하고 증서를 저장하세요.",u:""},
 {id:"sim",t:"eSIM·로밍 신청 (홍콩 + 마카오)",when:"출발 전날까지",d:"마카오에서도 쓸 수 있는 상품인지 확인하세요.",u:""},
 {id:"checkin",t:"항공 온라인 체크인 (가는 편·오는 편)",when:"각 출발 전",d:"가능 시작 시각은 항공사 안내를 확인하세요.",u:"https://www.koreanair.com/"},
 {id:"entry",t:"홍콩·마카오 입국 요건 확인",when:"출발 전",d:"여권 유효기간과 온라인 신고 필요 여부를 공식 안내에서 확인하세요.",u:"https://overseas.mofa.go.kr/"},
 {id:"ael",t:"공항철도(AEL) 승차권 준비",when:"도착 당일 가능",d:"현장 구매 또는 온라인 구매. 요금은 공식 사이트에서 확인하세요.",u:"https://www.mtr.com.hk/"},
 {id:"octopus",t:"옥토퍼스 카드 준비·충전",when:"도착 당일",d:"MTR·버스·트램 결제용. 공항에서 준비하는 것을 권합니다.",u:"https://www.mtr.com.hk/"}
],

/* ---------- 준비물 체크리스트 ---------- */
checklist: [
 {g:"서류·돈",items:["여권 (마카오 이동에도 필요)","항공권 e티켓","호텔 예약 확인서","여행자보험 증서","해외결제 카드","HKD 현금 (카우키 등 현금 전용)","MOP 또는 HKD 소액 (마카오)"]},
 {g:"전자기기",items:["휴대폰·충전기","보조배터리 (기내 휴대)","멀티 어댑터 (홍콩 콘센트 형태 확인)","이어폰","카메라·메모리 (선택)"]},
 {g:"의류·신발",items:["얇은 겉옷·긴팔 (12월 홍콩, 날씨 카드 확인)","편한 걷기 신발","트레킹용 신발 (드래곤스백)","갈아입을 옷 5일분","잠옷·속옷·양말"]},
 {g:"건강·위생",items:["상비약·개인 의약품","세면도구 (호텔 비치 여부 확인)","선크림·립밤","물티슈·손소독제"]},
 {g:"기타",items:["접이식 우산","작은 크로스백 (소매치기 대비)","물병·간식 (드래곤스백)","에코백","목베개 (야간 비행)"]}
],

/* ---------- 출처 ---------- */
sources: [
 {t:"홍콩 4박 5일 여행.md (사용자 첨부)",u:"",n:"일정·식당·장소의 기본 자료",c:"사용자 제공"},
 {t:"사용자 예약 정보 (항공 KE2005/KE2008, 숙소)",u:"",n:"예약번호·결제정보는 사이트에 넣지 않음",c:"사용자 제공"},
 {t:"Google 지도",u:"https://www.google.com/maps",n:"식당 영업시간·주소(가격대는 표시되지 않아 예산은 추정)",c:"2026-12-19 조회"},
 {t:"홍콩관광청",u:"https://www.discoverhongkong.com/",n:"장소 개요 확인용(개별 페이지 미열람)",c:"링크만 등록"},
 {t:"MTR 공식",u:"https://www.mtr.com.hk/",n:"노선·막차·AEL 확인용",c:"링크만 등록"},
 {t:"홍콩국제공항 공식",u:"https://www.hongkongairport.com/",n:"출국·체크인 안내 확인용",c:"링크만 등록"},
 {t:"피크트램·피크타워",u:"https://www.thepeak.com.hk/",n:"운행·요금 확인용",c:"링크만 등록"},
 {t:"타이퀀 공식",u:"https://www.taikwun.hk/",n:"개방 시간 확인용",c:"링크만 등록"},
 {t:"터보젯",u:"https://www.turbojet.com.hk/",n:"홍콩–마카오 페리 시간표 확인용",c:"링크만 등록"},
 {t:"마카오관광청",u:"https://www.macaotourism.gov.mo/",n:"마카오 장소 확인용",c:"링크만 등록"},
 {t:"마카오 교통국 (DSAT)",u:"https://www.dsat.gov.mo/",n:"버스 정보 확인용",c:"링크만 등록"},
 {t:"홍콩천문대",u:"https://www.hko.gov.hk/",n:"공식 날씨·경보 확인용",c:"링크만 등록"},
 {t:"외교부 재외공관",u:"https://overseas.mofa.go.kr/",n:"영사관 연락처 확인용",c:"링크만 등록"},
 {t:"Open-Meteo",u:"https://open-meteo.com/",n:"날씨 예보 API(사이트가 직접 조회)",c:"실시간 조회"}
]
};

/* 날짜별 머리 사진 (Wikimedia Commons, 가로 1280px로 줄인 사본) */
window.TRIPDATA.photos = [
  { src: "photos/day1.jpg", alt: "침사추이에서 본 빅토리아 하버 야경", by: "Comma Papana BS200", lic: "CC BY-SA 4.0", pos: "center 20%", light: 1.5, page: "https://commons.wikimedia.org/wiki/File:HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_front_square_Harbour_City_night_view_Victoria_Harbour_near_Star_Ferry_Piers_July_2020_SS2_01.jpg" },
  { src: "photos/day2.jpg", light: 1.25, alt: "빅토리아 피크에서 본 야경", by: "Benh LIEU SONG", lic: "CC BY-SA 4.0", pos: "center", page: "https://commons.wikimedia.org/wiki/File:Hong_Kong_Harbour_Night_2019-06-11.jpg" },
  { src: "photos/day3.jpg", alt: "드래곤스백 능선", by: "Seaman Christopher Veloicaza", lic: "퍼블릭 도메인", pos: "center", page: "https://commons.wikimedia.org/wiki/File:USS_Essex_visit_to_Hong_Kong_150610-N-FV739-266.jpg" },
  { src: "photos/day4.jpg", alt: "크리스마스이브의 성 바울 성당 유적", by: "Qqhhss", lic: "CC0", pos: "center 30%", page: "https://commons.wikimedia.org/wiki/File:%E6%BE%B3%E9%97%A8%E5%A4%A7%E4%B8%89%E5%B7%B4%E7%89%8C%E5%9D%8A%E5%B9%B3%E5%AE%89%E5%A4%9C.jpg" },
  { src: "photos/day5.jpg", alt: "초이훙 아파트 농구장", by: "Exploringlife", lic: "CC BY-SA 4.0", pos: "center", page: "https://commons.wikimedia.org/wiki/File:Choi_Hung_Estate_Badminton_and_Basketball_Court.jpg" },
  { src: "photos/day6.jpg", alt: "홍콩국제공항 계류장", by: "そらみみ", lic: "CC BY-SA 4.0", pos: "center", page: "https://commons.wikimedia.org/wiki/File:Apron_of_Hong_Kong_International_Airport_5.jpg" }
];

/* 식당별 대표 메뉴 [한글, 현지어, 영문, 가격(HK$ 또는 MOP, 모르면 null), 근거]. 2026-12-19 웹 검색 */
window.TRIPDATA.dishes = {
 r1: {"src": "https://www.foodpanda.hk/restaurant/x0nw/ho-hung-kee-1946-congee-and-noodle-shop/reviews", "list": [["새우 완탕면(소)", "鮮蝦雲吞麵", "Shrimp wonton noodle soup", "63", "배달앱, 날짜 미표시"], ["돼지고기 피단죽", "皮蛋瘦肉粥", "Pork & century egg congee", "98", "배달앱"], ["소고기 볶음 쌀국수", "乾炒牛河", "Stir-fried beef ho fun", "179", "배달앱"]]},
 r2: {"src": "https://ordinarypatrons.com/2024/03/28/yat-lok-roast-goose-hong-kong-michelin-star-restaurant/", "list": [["거위구이 다리 1/4마리", "燒鵝下庄髀", "Roast goose leg quarter", "220", "2024 방문기"], ["거위구이 반 마리", "燒鵝半隻", "Half roast goose", "350", "후기, 날짜 미상"], ["차슈 덮밥", "叉燒飯", "BBQ pork rice", null, ""]]},
 r3: {"src": "https://sg.trip.com/moments/poi-mak-s-noodle-13588828/", "list": [["완탕면", "招牌雲吞麵", "Signature wonton noodles", "48", "2025 후기"], ["소고기 양지 완탕면", "牛腩雲吞麵", "Beef brisket wonton noodles", "57", "최근 후기"], ["짜장면(홍콩식 비빔면)", "炸醬麵", "Zha jiang noodles", null, ""]]},
 r4: {"src": "https://openrice.com/en/hongkong/r-cheung-hing-kee-shanghai-pan-fried-buns-central-shanghai-chinese-buns-r554383", "list": [["돼지고기 군만두(4개)", "招牌生煎包", "Pan-fried pork buns (4)", "38", "2023, 센트럴점"], ["게살 군만두", "蟹粉生煎包", "Crab roe pan-fried buns", null, ""], ["냉이 훈툰", "上海薺菜餛飩", "Shepherd's purse wontons", "32", "2017, 오래된 가격"]]},
 r5: {"src": "https://openrice.com/en/hongkong/r-mammy-pancake-causeway-bay-hong-kong-style-r433926", "list": [["오리지널 에그 와플", "原味雞蛋仔", "Original egg waffle", null, ""], ["초콜릿 칩 에그 와플", "朱古力雞蛋仔", "Chocolate egg waffle", "22", "2018, 오래된 가격"], ["홍콩식 와플", "格仔餅", "Grid waffle", null, ""]]},
 r6: {"src": "https://hk.trip.com/moments/poi-sang-kee-congee-shop-13588836/", "list": [["생선살·어묵볼 죽", "魚片魚球粥", "Fish slice & fish ball congee", "47", "2026 후기"], ["소고기죽", "鮮牛肉粥", "Fresh beef congee", "37", "2026 후기"], ["생선살 죽", "鮮鯇魚片粥", "Grass carp congee", "39", "약 5년 전 후기"]]},
 r7: {"src": "https://www.afar.com/places/dim-sum-square", "list": [["새우 딤섬", "蝦餃", "Har gow", null, ""], ["돼지고기 새우 딤섬", "燒賣", "Siu mai", null, ""], ["라이스롤", "腸粉", "Cheung fun", null, ""]]},
 r8: {"src": "https://www.openrice.com/zh/hongkong/r-%E5%8B%9D%E9%A6%99%E5%9C%92-%E4%B8%AD%E7%92%B0-%E6%B8%AF%E5%BC%8F-r10577/reviews", "list": [["토마토 소고기 마카로니", "番茄鮮牛肉通粉", "Tomato beef macaroni", "42", "2025.11 후기"], ["레몬 꿀 버터 토스트", "檸蜜脆脆", "Lemon honey crispy toast", "25", "2025.11 후기"], ["홍콩 밀크티", "奶茶", "HK milk tea", null, ""]]},
 r9: {"src": "https://www.openrice.com/en/hongkong/r-lin-heung-lau-central-guangdong-dim-sum-r662427", "list": [["돼지간 슈마이", "鮮豬潤燒賣", "Pork liver siu mai", "35", "2024.10 후기"], ["새우 딤섬", "蝦餃", "Har gow", null, ""], ["연용 찐빵", "蓮蓉包", "Lotus paste bun", null, ""]]},
 r10: {"src": "https://www.foodpanda.hk/restaurant/w7ee/lan-fong-yuen-tsim-sha-tsui", "list": [["스타킹 밀크티", "絲襪奶茶", "Silk stocking milk tea", "27", "배달앱, 침사추이점"], ["돼지갈비 번", "豬扒包", "Pork chop bun", "35", "배달앱, 침사추이점"], ["파기름 닭고기 비빔면", "蔥油雞扒撈丁", "Scallion chicken tossed noodles", null, ""]]},
 r11: {"src": "https://www.openrice.com/en/hongkong/dish/latte-%E5%8D%8A%E8%B7%AF%E5%92%96%E5%95%A1-d390575", "list": [["카페라테", "鮮奶咖啡", "Latte", "40~45", "OpenRice, 날짜 혼재"], ["귀리우유 아이스 라테", "燕麥奶凍鮮奶咖啡", "Iced oat latte", "50", "후기"], ["파르마햄 스크램블 에그 사워도우", "巴馬火腿炒蛋酸種麵包", "Scrambled egg & Parma ham sourdough", null, ""]]},
 r12: {"src": "https://www.openrice.com/en/hongkong/r-bakehouse-wan-chai-western-bakery-r558300", "list": [["사워도우 에그타르트", "酸種蛋撻", "Sourdough egg tart", "12~13", "2025"], ["크루아상", "牛角酥", "Croissant", "18", "OpenRice 메뉴"], ["시나몬 피칸 롤", "肉桂合桃卷", "Cinnamon pecan roll", "30", "Time Out, 날짜 미상"]]},
 r13: {"src": "https://openrice.com/en/hongkong/r-kau-kee-restaurant-central-guangdong-noodles-rice-noodles-r1618", "list": [["카레 소고기 양지면", "咖喱牛腩麵", "Curry brisket noodles", "약 60", "2022 후기"], ["맑은 국물 소고기 양지면", "清湯牛腩麵", "Clear broth brisket noodles", null, ""], ["카레 소 힘줄 이면", "咖喱牛筋腩伊麵", "Curry tendon e-fu noodles", null, ""]]},
 r14: {"src": "https://indulgenteats.com/2025/03/01/10-must-try-local-foods-best-restaurants-central-hong-kong-food-crawl/", "list": [["왕새우 완탕면", "鮮蝦雲吞麵", "King prawn wonton noodles", "40", "2025.3 기사"], ["어묵볼 국수", "鯪魚球麵", "Dace fish ball noodles", null, ""], ["소고기 국수", "牛肉麵", "Beef noodles", null, ""]]},
 r15: {"src": "https://www.openrice.com/en/hongkong/r-%E9%99%B8%E7%BE%BD%E8%8C%B6%E5%AE%A4-%E4%B8%AD%E7%92%B0-%E7%B2%B5%E8%8F%9C-%E5%BB%A3%E6%9D%B1-%E9%BB%9E%E5%BF%83-r1966/reviews?page=2", "list": [["돼지고기 새우 딤섬(3개)", "燒賣", "Siu mai (3)", "60+", "2025.6 후기"], ["새우 딤섬", "蝦餃", "Har gow", null, ""], ["돼지간 슈마이", "豬潤燒賣", "Pork liver siu mai", null, ""]]},
 r17: {"src": "https://www.foodpanda.hk/restaurant/f8wg/arabica-hong-kong-star-ferry", "list": [["스패니시 라테", "西班牙鮮奶咖啡", "Spanish latte", "61", "배달앱, 스타페리점"], ["카페라테", "鮮奶咖啡", "Latte", null, ""], ["말차 라테", "抹茶鮮奶", "Matcha latte", null, ""]]},
 r19: {"src": "https://thebeat.asia/dining-passport/dining-deals/hong-kong/ole-spanish-restaurant", "list": [["주말 파에야 브런치(1인)", "週末西班牙飯早午餐", "Weekend free-flow paella brunch", "488~", "The Beat"], ["평일 점심 3코스(1인)", "三道菜午餐", "Three-course weekday lunch", "288~", "후기, 날짜 미상"], ["해산물 파에야", "西班牙海鮮飯", "Seafood paella", null, ""]]},
 r21: {"src": "https://www.mirrormedia.mg/story/20230322food004", "list": [["돼지갈비 라면", "豬扒麵", "Pork chop noodles", "25~28", "후기·기사"], ["아이스 밀크티", "凍奶茶", "Iced milk tea", "20", "2023 기사"], ["런천미트 계란면+아이스 밀크티", "餐蛋麵+凍奶茶", "Luncheon meat egg noodle set", "48", "2025 후기"]]},
 r22: {"src": "https://www.mirrormedia.mg/story/20230320tour012", "list": [["라이완 정자죽", "荔灣艇仔粥", "Sampan congee", "46", "2023 기사"], ["튀긴 꽈배기빵", "鮮炸油條", "Fried dough stick", "28", "2023 기사"], ["소스 라이스롤", "混醬腸粉", "Rice rolls with mixed sauce", "32", "2023 기사"]]},
 r23: {"src": "https://www.openrice.com/en/hongkong/r-%E6%84%9B%E6%96%87%E7%94%9F-sham-shui-po-hong-kong-style-r14257/reviews?page=2", "list": [["흑후추 감자 소고기", "黑椒薯仔牛柳粒", "Black pepper beef cubes with potato", null, ""], ["후추소금 생선튀김", "椒鹽九肚魚", "Salt & pepper Bombay duck fish", null, ""], ["마늘튀김 새우볶음", "避風塘炒虎蝦", "Typhoon shelter tiger prawns", null, ""]]},
 r24: {"src": "https://www.stheadline.com/realtime-finance/3603534/", "list": [["솥밥(가장 싼 메뉴)", "煲仔飯", "Claypot rice", "75~", "2026.8 기사"], ["삼겹살 절임채소 솥밥", "菜肉飯", "Pork belly & salted vegetable claypot rice", "95", "블로그, 날짜 미상"], ["지글지글 닭고기 뚝배기", "啫啫雞煲", "Sizzling chicken claypot", "100", "2025 기사"]]},
 r25: {"src": "", "list": [["마늘튀김 게볶음", "避風塘炒蟹", "Typhoon shelter crab", null, ""], ["두치 고추 조개볶음", "豉椒炒蜆", "Clams in black bean sauce", null, ""], ["마늘 당면 가리비찜", "蒜蓉粉絲蒸扇貝", "Steamed scallops with garlic", null, ""]]},
 r26: {"src": "https://www.foodpanda.hk/restaurant/x4tf/tim-ho-wan-the-dim-sum-specialists-sham-shui-po?r=1", "list": [["차슈 소보로번(3개)", "酥皮焗叉燒包", "Baked BBQ pork buns (3)", "44~52", "배달앱, 매장가는 더 낮을 수 있음"], ["새우 딤섬", "蝦餃", "Har gow", "49~58", "배달앱, 매장가는 더 낮을 수 있음"], ["진피 소고기 완자", "陳皮牛肉球", "Beef balls with dried tangerine peel", null, ""]]},
 r27: {"src": "https://www.bring-you.info/?p=357872", "list": [["새우 완탕면", "鮮蝦雲吞麵", "Shrimp wonton noodles", "45~48", "블로그·후기, 10% 봉사료 사례"], ["새우알 비빔면", "蝦子撈麵", "Shrimp roe tossed noodles", "78", "여행기"], ["돼지고기 피단죽", "皮蛋瘦肉粥", "Pork & century egg congee", null, ""]]},
 r28: {"src": "https://www.bring-you.info/?p=357753", "list": [["돼지갈비 번", "豬扒包", "Pork chop bun", "38", "후기"], ["두꺼운 계란 돼지갈비 번", "厚蛋豬扒包", "Thick egg pork chop bun", "50", "후기"], ["아이스 밀크티", "凍奶茶", "Iced milk tea", "18", "후기"]]},
 r29: {"src": "https://openrice.com/en/macau/restaurant/avenida-de-almeida-ribeiro-cafe-e-nata-margarets/23791", "list": [["에그타르트 1개", "葡撻", "Portuguese egg tart", "11", "2024.10 후기"], ["에그타르트 6개", "葡撻六件", "Egg tarts (6)", "65", "2024.10 후기"], ["샌드위치", "三文治", "Sandwich", null, ""]]},
 r30: {"src": "https://macaonews.org/food-drink/macau-manteigaria-pastel-de-nata-opens-macao/", "list": [["에그타르트 1개", "葡撻", "Pastel de nata", null, ""], ["에그타르트 6개", "葡撻六件", "Box of 6", null, ""], ["에스프레소", "特濃咖啡", "Espresso", null, ""]]},
 r31: {"src": "https://www.trvlogue.com/zh-Hant/lord-stows-macao-egg-tarts", "list": [["에그타르트 1개", "葡撻", "Egg tart", "11", "여행 사이트, 콜로안 본점"], ["에그타르트 6개", "葡撻六件", "Box of 6", "65", "여행 사이트, 콜로안 본점"], ["커피", "咖啡", "Coffee", null, ""]]},
 r32: {"src": "https://www.openrice.com/en/hongkong/r-%E6%BE%B3%E9%96%80%E5%A4%A7%E5%88%A9%E4%BE%86%E8%A8%98%E8%B1%AC%E6%89%92%E5%8C%85-%E6%B0%B9%E4%BB%94%E8%88%8A%E5%9F%8E%E5%8D%80-%E6%B8%AF%E5%BC%8F-r23967/reviews", "list": [["돼지갈비 번", "豬扒包", "Pork chop bun", "48", "2016, 오래된 가격"], ["파인애플 번 돼지갈비", "菠蘿豬扒包", "Pork chop pineapple bun", null, ""], ["밀크티", "奶茶", "Milk tea", null, ""]]},
 r33: {"src": "https://www.openrice.com/zh/hongkong/r-%E6%BE%B3%E6%B4%B2%E7%89%9B%E5%A5%B6%E5%85%AC%E5%8F%B8-%E4%BD%90%E6%95%A6-%E6%B8%AF%E5%BC%8F-%E7%94%9C%E5%93%81-%E7%B3%96%E6%B0%B4-r90/reviews?page=9", "list": [["아침 세트", "茶餐", "Set meal", "52", "후기, 날짜 미상"], ["스크램블 에그 토스트", "炒蛋多士", "Scrambled egg toast", null, ""], ["우유 푸딩", "燉鮮奶", "Steamed milk pudding", null, ""]]},
 r34: {"src": "https://www.openrice.com/en/hongkong/r-%E5%A6%B9%E8%A8%98%E7%94%9F%E6%BB%BE%E7%B2%A5%E5%93%81-%E6%97%BA%E8%A7%92-%E7%B2%A4%E8%8F%9C-%E5%B9%BF%E4%B8%9C-%E7%B2%A5%E5%93%81-r2381/reviews", "list": [["돼지 내장 모둠죽", "及第粥", "Assorted pork offal congee", "36", "후기"], ["돼지간죽", "生滾豬潤粥", "Pork liver congee", "42", "후기"], ["자차이 소고기 라이스롤", "榨菜牛肉腸", "Beef & pickle rice roll", "33", "후기"]]},
 r35: {"src": "https://travel.yam.com/article/137630", "list": [["새우 딤섬", "鮮蝦餃", "Har gow", "42", "여행 기사"], ["차슈 소보로번", "叉燒焗餐包", "Baked BBQ pork buns", "25", "여행 기사"], ["돼지고기 새우 딤섬", "燒賣", "Siu mai", "24", "OpenRice"]]},
 r37: {"src": "https://www.mirrormedia.mg/story/20260925food004", "list": [["버터 파인애플 번", "菠蘿油", "Pineapple bun with butter", "12~13", "2026 기사·후기"], ["프렌치토스트", "西多士", "HK French toast", "약 20", "여행 기사"], ["홍콩 밀크티", "奶茶", "HK milk tea", null, ""]]},
 r38: {"src": "https://hk.trip.com/moments/theme/poi-mak-man-kee-noodle-shop-11741109-restaurant-993134/", "list": [["새우 완탕면", "鮮蝦雲吞麵", "Shrimp wonton noodles", "46", "2026 후기"], ["남유 족발 비빔면", "南乳豬手撈麵", "Pork knuckle lo mein", "약 50", "블로그"], ["완탕 비빔면", "雲吞撈麵", "Wonton lo mein", "44", "2019 후기"]]}
};
[["r16","r9"],["r18","r2"],["r20","r14"],["r36","r26"]].forEach(function (a) { window.TRIPDATA.dishes[a[0]] = window.TRIPDATA.dishes[a[1]]; });
