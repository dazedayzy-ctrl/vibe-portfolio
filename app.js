/**
  DPI Policy Tour - Application Script [Phase 2 Upgraded]
  Handles interactive planner state, inline schedule editing, backup institution swapping,
  and customized invoice builder logic.
*/

// Dynamic Database with Primary & Alternative options for 4 countries x 4 topics
const programDatabase = {
  // --- SINGAPORE ---
  "singapore_smartcity": {
    title: "싱가포르 스마트시티 & 미래 교통 정책 연수",
    duration: "3박 4일 추천",
    // Institutions: Primary at index 0, Alts at 1, 2
    institutions: [
      {
        name: "싱가포르 스마트국가전략실 (SNDGO)",
        desc: "국가 차원의 디지털 트랜스포메이션 'Smart Nation' 이니셔티브와 공공 서비스 혁신 전략 발표회 참여 및 실무자 워크숍 진행.",
        feeOffset: 0
      },
      {
        name: "싱가포르 정부기술청 (GovTech)",
        desc: "싱가포르 전자정부 핵심 서비스 포털(Singpass) 개발 프로세스 및 공공 데이터 분산 허브 인프라 아키텍처 실무 면담.",
        feeOffset: 1500000 // 섭외비 차액 (+150만원)
      },
      {
        name: "싱가포르 국립대학 스마트모빌리티 센터 (NUS)",
        desc: "산학 연계 스마트 모빌리티 및 AI 연구 센터 견학, 미래 자율주행 대중교통 제어 알고리즘 브리핑 및 테스트베드 투어.",
        feeOffset: -1000000 // 섭외비 차액 (-100만원)
      }
    ],
    // Field Trips: Primary at index 0, Alts at 1, 2
    fieldTrips: [
      {
        name: "URA 싱가포르 도시개발청 전시관",
        desc: "싱가포르의 종합 토지 이용 계획과 센서 기반 커넥티드 대중교통 인프라 시각 자료 관람 및 도심지 설계 모형 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "마리나 베이 샌즈 친환경 빌딩 엔지니어링 지하 설비",
        desc: "초대형 랜드마크 빌딩 지하에 숨겨진 순환형 수자원 냉각 장치와 친환경 고효율 열교환기 도슨트 기술 시찰 투어.",
        costOffsetPerPerson: 40000 // 1인당 +4만원
      },
      {
        name: "싱가포르 주롱 혁신지구 (JID) 에코 팩토리",
        desc: "도심 친환경 제조업 스마트 팩토리 리빙랩 지구 방문, AI 품질 관리 로봇 및 재생에너지 순환 산업 구조 시찰.",
        costOffsetPerPerson: -20000 // 1인당 -2만원
      }
    ],
    day1: { title: "창이 국제공항 입국 및 현지 오리엔테이션", desc: "전용 차량 탑승 후 호텔 체크인 및 현지 총괄 매니저 연수 일정 브리핑" },
    day2: { title: "SNDGO/GovTech 본부 공식 미팅 및 세미나", desc: "국가 데이터 허브 구축 및 공공 디지털 프레임워크 질의응답" },
    day3: { title: "URA Gallery 시계열 도시 계획 시찰 및 기술 투어", desc: "지능형 교통 관제 시스템 모니터링 룸 시찰 및 친환경 녹색 빌딩 설계 기법 청취" }
  },
  "singapore_agriculture": {
    title: "싱가포르 빌딩농업 및 푸드테크 식품안전 연수",
    duration: "3박 4일 추천",
    institutions: [
      {
        name: "싱가포르 식품청 (SFA)",
        desc: "식품 수입 의존도를 낮추기 위한 '30 by 30' 자급률 정책 브리핑 및 아시아 도심형 농업 육성 제도 혁신 미팅.",
        feeOffset: 0
      },
      {
        name: "싱가포르 난양공대 식품과학연구소 (NTU)",
        desc: "대체 단백질 및 바이오 부산물 새활용 식품 코팅 기술 연구실 시찰 및 글로벌 학계 공동 프로젝트 브리핑.",
        feeOffset: 1000000
      },
      {
        name: "아시아 농식품 기술 협회 (APA)",
        desc: "아태지역 농식품 푸드테크 투자 네트워크 동향 및 스타트업 인큐베이팅 정책 라운드테이블 미팅.",
        feeOffset: -500000
      }
    ],
    fieldTrips: [
      {
        name: "현지 스마트 수직 농장 (Sustenir Agriculture)",
        desc: "한정된 국토를 극복하기 위해 설계된 도심 빌딩 내부의 고효율 수직 수경 재배 설비 시찰 및 자동 제어 소프트웨어 시연.",
        costOffsetPerPerson: 0
      },
      {
        name: "로테르담식 수상 목장 (싱가포르 연안 플로팅 팜)",
        desc: "연안 해수면 위에 떠 있는 스마트 어류/패류 양식장 방문, 모바일 수질 관리 기기 및 고밀도 사육 기법 시찰.",
        costOffsetPerPerson: 50000
      },
      {
        name: "싱가포르 푸드 이노베이션 리서치 센터 (FIRC)",
        desc: "현지 농가와 협업하는 가공식품 유효기간 연장 진공 포장 기술 및 성분 분석 랩 테크니컬 가이드라인 청취.",
        costOffsetPerPerson: -10000
      }
    ],
    day1: { title: "싱가포르 입국 및 아시아 식품 유통 트렌드 세미나", desc: "국제 식품 안전 가이드라인 현황 및 현지 유통시장 인프라 사전 학습" },
    day2: { title: "SFA 본부 공식 정책 브리핑 및 대체육 인허가 세미나", desc: "세계 최초 배양육 시판 허가 배경 및 바이오 푸드 테크 규제 샌드박스 정책 청취" },
    day3: { title: "Sustenir 빌딩형 실내 수직농장 현장 참관 및 기술 회의", desc: "인공 조명(LED) 및 양액 재배를 통한 생산 최적화 원리와 에너지 소모 절감 기술 분석" }
  },
  "singapore_energy": {
    title: "싱가포르 탄소중립 및 친환경 그리드 에너지 연수",
    duration: "3박 4일 추천",
    institutions: [
      {
        name: "싱가포르 에너지시장청 (EMA)",
        desc: "국가 마이크로그리드 시스템 운영 현황 및 동남아 역내 저탄소 전력망 연계 시스템(LTMS-PIP) 전략 토론.",
        feeOffset: 0
      },
      {
        name: "싱가포르 탄소 거래소 (CIX)",
        desc: "아시아 탄소 배출권 거래 플랫폼의 규정 프레임워크 및 탄소 오프셋 검증 디지털 플랫폼 기술 미팅.",
        feeOffset: 2000000
      },
      {
        name: "세마카우 쓰레기 매립 에코 아일랜드 관리 센터",
        desc: "세계 최초 인공 해상 매립지 세마카우 섬의 친환경 자원 회수 및 에코 파크 조성 조경 정책 질의응답.",
        feeOffset: -800000
      }
    ],
    fieldTrips: [
      {
        name: "싱가포르 남부 해상 태양광 발전단지 및 에너지 허브",
        desc: "한정된 면적을 극복하기 위해 서부 해안 및 해수면에 조성된 대형 부유식 태양광 패널 시공 기술 및 전력 수송로 견학.",
        costOffsetPerPerson: 0
      },
      {
        name: "싱가포르 리틀인디아 하이브리드 ESS 실증 센터",
        desc: "고밀도 인구 밀집 지역의 분산형 전력 조절을 위해 도입한 리튬이온 기반 대용량 ESS 배터리 컨테이너 실물 시찰.",
        costOffsetPerPerson: 30000
      },
      {
        name: "투아스 넥서스 (Tuas Nexus) 폐기물-물 통합 순환 기지",
        desc: "폐수 정화 처리와 고형 폐기물 소각 발전을 세계 최초로 연계 통합한 복합 자원 회수 에너지 공장 견학.",
        costOffsetPerPerson: 10000
      }
    ],
    day1: { title: "싱가포르 창이공항 입국 및 친환경 정책 연수 오리엔테이션", desc: "친환경 전용 셔틀 차량 승차 및 환경 세미나 자료 전달" },
    day2: { title: "EMA 본사 기후변화 대응 친환경 스마트그리드 질의응답", desc: "저탄소 에너지 저장장치(ESS) 도입 정책 및 공공 분산 전원 네트워크 설계 정책 청취" },
    day3: { title: "부유식 태양광 테스트베드 선상 시찰 및 세미나", desc: "수질 보존 기술 및 부유식 패널 내구성 유지 설계에 관한 테크니컬 가이딩" }
  },
  "singapore_healthcare": {
    title: "싱가포르 통합 헬스케어 및 시니어 디지털 복지 연수",
    duration: "3박 4일 추천",
    institutions: [
      {
        name: "싱가포르 보건복지부 산하 ALIGN 부서",
        desc: "초고령 사회 진입 대비 'Healthier SG' 예방 의학 프로그램 및 스마트 복지관 디지털 보조기기 공급 활성화 제도 미팅.",
        feeOffset: 0
      },
      {
        name: "싱가포르 통합 의료 관리 그룹 (SingHealth)",
        desc: "국가 통합 EMR(전자의무기록) 플랫폼 운영 실태 및 보건의료 빅데이터 가공 보안 프로토콜 면담.",
        feeOffset: 1800000
      },
      {
        name: "싱가포르 실버 혁신재단 (AIC)",
        desc: "시니어 주거 복지 케어 및 은퇴자 커뮤니티 전용 일자리 매칭 공공 바우처 전달 제도 세미나.",
        feeOffset: -700000
      }
    ],
    fieldTrips: [
      {
        name: "캄풍 아드미랄티 (Kampung Admiralty) 시니어 복지 단지",
        desc: "주거, 보건의료, 커뮤니티, 상업 시설이 하나로 결합된 세계적인 시니어 주거 랜드마크 방문 및 무장애 배리어 프리 디자인 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "싱가포르 종합병원 (SGH) 재활 로봇 센터",
        desc: "의료진 보조 및 환자 보행 재활을 위한 외골격 로봇 장비와 모니터링 VR 재활 치료실 현장 관람.",
        costOffsetPerPerson: 35000
      },
      {
        name: "렌 하트 파크 (Lendlease Heart Park) 장벽 없는 녹색 커뮤니티",
        desc: "휠체어 사용자 및 인지 저하 어르신들을 위해 경사도와 시각 자극 식물을 설계한 공공 무장애 힐링 파크 시찰.",
        costOffsetPerPerson: -15000
      }
    ],
    day1: { title: "싱가포르 입국 및 아시아 보건의료 복지 포럼 오리엔테이션", desc: "호텔 체크인 및 시니어 복지 정책 연수 가이드북 제공" },
    day2: { title: "MOH 산하 헬스케어 혁신 허브 공식 방문 및 전문가 미팅", desc: "웨어러블 디바이스 연계 만성질환 모니터링 정책 및 공공 보험 지원 제도 설명회" },
    day3: { title: "캄풍 아드미랄티 복합 시니어 센터 현장 체험 및 주민 교류", desc: "노소 통합 프로그램(유치원과 양로원 연계) 및 공공 의료 커뮤니티 공간 혁신 사례 탐방" }
  },

  // --- NETHERLANDS ---
  "netherlands_smartcity": {
    title: "네덜란드 암스테르담 스마트 시티 거버넌스 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "암스테르담 시청 스마트시티국 (ASC)",
        desc: "시민 주도형 오픈 이노베이션 플랫폼인 'Amsterdam Smart City' 거버넌스 구성 및 민관 파트너십 구축 정책 회의.",
        feeOffset: 0
      },
      {
        name: "네덜란드 기획재정연구소 스마트 혁신부 (TNO)",
        desc: "국가 인프라 데이터 트윈 가이드라인 및 국토 공간 데이터 인공지능 시뮬레이션 활용 세미나.",
        feeOffset: 2000000
      },
      {
        name: "바헤닝언 시 스마트 에너지 위원회",
        desc: "소규모 로컬 에코 그리드 활성화를 위한 주민 자치 협동조합 인허가 완화 정책 실무 세션.",
        feeOffset: -1200000
      }
    ],
    fieldTrips: [
      {
        name: "드 훠벌스 (De Ceuvel) 순환형 지속가능 지구",
        desc: "구 조선소 부지를 자원 순환형 스마트 에코 커뮤니티로 재생시킨 친환경 주거 및 오피스 지구 친환경 단지 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "암스테르담 중앙역 통합 버스/자전거 환승 센터",
        desc: "운하 밑 지하에 구축된 7,000대 규모의 자전거 자동 파킹 도크 및 스마트 환승 교통 관제망 테크니컬 가이딩.",
        costOffsetPerPerson: 45000
      },
      {
        name: "스트라툼세이든 (Stratumseind) 로드 안전 모니터링 가로망",
        desc: "소음 및 센서 데이터 수집을 통해 치안 위협을 지능적으로 차단하는 아인트호벤 첨단 스마트 조명 가로망 시찰.",
        costOffsetPerPerson: -20000
      }
    ],
    day1: { title: "스키폴 국제공항 입국 및 호텔 이동", desc: "암스테르담 시내 이동, 환영 석식 및 가이드 브리핑" },
    day2: { title: "암스테르담 스마트시티 사무국(ASC) 공식 미팅", desc: "시민 참여형 도시 문제 해결 솔루션 발굴 프로세스 및 공공 데이터 활용 법령 학습" },
    day3: { title: "De Ceuvel 친환경 도시재생 시찰 및 스마트 그리드 참관", desc: "태양광, 폐수 처리, 토양 정화 식물 필터를 활용한 순환 경제 기술 현장 조사" }
  },
  "netherlands_agriculture": {
    title: "네덜란드 첨단 스마트팜 및 농업 혁신 생태계 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "와게닝겐 대학교 및 연구소 (WUR)",
        desc: "세계 최고 농업 대학의 산학 협력 '푸드 밸리(Food Valley)' 클러스터 운영 전략 및 지속 가능한 정밀농업 핵심 기술 세미나.",
        feeOffset: 0
      },
      {
        name: "네덜란드 온실 원예 협회 (Glastuinbouw NL)",
        desc: "네덜란드 전체 유리온실 농가 에너지 절감 자율 조율 기구의 에너지 제로 유리온실 정책 포럼.",
        feeOffset: 1500000
      },
      {
        name: "세계 원예 엑스포 조직 위원회 (Floriade)",
        desc: "친환경 미래 지속가능 도시원예 기술 표준 개발 동향 및 공공 가이드라인 안내 미팅.",
        feeOffset: -800000
      }
    ],
    fieldTrips: [
      {
        name: "세계 최초 수상 낙농 목장 (Floating Farm Rotterdam)",
        desc: "로테르담 항구 해수면 위에 조성된 친환경 로봇 자동화 수상 유제품 농장 시찰 및 가축 분뇨 자원화 정화 설비 탐방.",
        costOffsetPerPerson: 0
      },
      {
        name: "코퍼트 (Koppert) 친환경 생물적 방제 연구 단지",
        desc: "화학 농약 대신 천적 곤충 및 유익한 미생물을 활용한 지속가능 정밀 재배용 연구소 및 온실 시찰.",
        costOffsetPerPerson: 55000
      },
      {
        name: "웨스틀란트 (Westland) 첨단 연동식 유리온실 클러스터",
        desc: "지열 난방 파이프와 다중 스크린 차광막으로 최적 온도를 관리하는 대규모 하이테크 원예 수출 단지 도슨트 시찰.",
        costOffsetPerPerson: -25000
      }
    ],
    day1: { title: "암스테르담 스키폴 공항 입국 및 푸드밸리 이동", desc: "와게닝겐 인근 호텔 체크인 및 네덜란드 스마트 농업 기술 사전 세션" },
    day2: { title: "와게닝겐 대학 연구소(WUR) 스마트 온실 연구 센터 방문", desc: "AI 기반 환경 제어 시스템 및 자율 주행 수확 로봇 연구 단지 시찰 및 미팅" },
    day3: { title: "로테르담 플로팅 팜 현장 방문 및 친환경 수자원 관리 분석", desc: "도시 유휴 해수면을 활용한 로봇 밀킹 시스템 및 빗물 활용 목초 재배 장치 견학" }
  },
  "netherlands_energy": {
    title: "네덜란드 해상 풍력 및 에너지 수소 경제 벨트 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "네덜란드 기후에너지부 (EZK)",
        desc: "북해 해상 풍력 발전 단지 개발 로드맵 및 그린 수소 생산·배관 인프라 전환 세부 법안 공식 브리핑 참여.",
        feeOffset: 0
      },
      {
        name: "네덜란드 국영 가스 전력망 공사 (Gasunie)",
        desc: "기존 천연가스 그리드를 수소 전송 그리드로 변환하는 국가 수소 백본(Hydrogen Backbone) 전략 세미나.",
        feeOffset: 2500000
      },
      {
        name: "북해 에너지 연대 연구 플랫폼 (North Sea Energy)",
        desc: "북해 연안 국가 간 해상 풍력 송전망 공유 협약 및 풍력 하이브리드 그리드 공동 연구소 전문가 미팅.",
        feeOffset: -1000000
      }
    ],
    fieldTrips: [
      {
        name: "로테르담 항만청 (Port of Rotterdam) 저탄소 스마트 허브",
        desc: "유럽 최대 규모의 탄소 포집 및 저장(CCS) 프로젝트인 'Porthos' 설비 구역 및 항만 탄소 중립 물류 시스템 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "하를렘 그린 수소 보일러 마을 (Heerhugowaard)",
        desc: "100% 그린 수소 보일러와 파이프라인으로 겨울철 가구 난방을 자급자족하는 수소 시범 주택 타운 관람.",
        costOffsetPerPerson: 40000
      },
      {
        name: "델프트 공대 (TU Delft) 신재생에너지 인큐베이팅 센터",
        desc: "학계 주도로 연구되는 차세대 페로브스카이트 태양전지 패널 및 해상 태양광 구조물 파일럿 연구단지 시찰.",
        costOffsetPerPerson: -15000
      }
    ],
    day1: { title: "네덜란드 암스테르담 입국 및 기후 정책 브리핑", desc: "기후 위기 대응 수자원 및 에너지 전환 정책 현황 안내 세미나" },
    day2: { title: "EZK 기후에너지 정책 심의관 공식 면담", desc: "해상 풍력 단지 개발 인허가 프로세스 및 수소 보조금 제도(SDE++) 정책 미팅" },
    day3: { title: "로테르담 스마트 항만 CO2 회수 파이프라인 기지 견학", desc: "항만 터미널 에너지 저장 장치 및 선박 친환경 청정에너지 공급 인프라 시찰" }
  },
  "netherlands_healthcare": {
    title: "네덜란드 선진 의료 요양 및 디멘시아 빌리지 복지 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "네덜란드 보건의료복지부 (VWS)",
        desc: "커뮤니티 중심의 통합 돌봄(Buurtzorg) 간호 모델 및 환자 존엄성 유지를 위한 보건 재정 지원 정책 토론.",
        feeOffset: 0
      },
      {
        name: "네덜란드 환자 거버넌스 재단 (Patiëntenfederatie)",
        desc: "의료 수혜자의 선택권 확보 및 장기 요양 시설 안전 기준 모니터링 공공 인허가 기구 세미나.",
        feeOffset: 1600000
      },
      {
        name: "로테르담 공공 실버 케어 지원 센터 (AIC Rotterdam)",
        desc: "홀몸 노인을 위한 주간 보호 프로그램 서비스 및 지자체 매칭 생활 관리사 모니터링 복지 미팅.",
        feeOffset: -900000
      }
    ],
    fieldTrips: [
      {
        name: "호그벡 치매마을 (De Hogeweyk Dementia Village)",
        desc: "치매 환자들이 일반인처럼 마트, 극장, 정원을 자유롭게 이용하며 돌봄을 받는 세계 최초의 주거형 치매 타운 벤치마킹 견학.",
        costOffsetPerPerson: 0
      },
      {
        name: "뷰르트조르흐 (Buurtzorg) 지역 거점 복지 허브 센터",
        desc: "10~12명의 전문 간호사가 1개 권역을 책임지는 환자 밀착형 홈케어 소그룹 운영 현장 참관 및 미팅.",
        costOffsetPerPerson: 35000
      },
      {
        name: "암스테르담 그린 액티브 시니어 가든",
        desc: "노인들이 도시 원예 활동을 통해 사회적 고립을 극복하도록 조성된 커뮤니티 기반 치유 정원(Healing Garden) 현장 투어.",
        costOffsetPerPerson: -10000
      }
    ],
    day1: { title: "스키폴 공항 입국 및 보건 복지 정책 연수 브리핑", desc: "숙소 배정 및 치매 치료와 주거 통합 시스템 소개 자료 분석" },
    day2: { title: "VWS 정부 보건 정책 담당관 회의 및 뷰르트조르흐 모델 면담", desc: "자가 조직 간호사 네트워크를 통한 비용 효율성 향상 및 돌봄 만족도 증대 비결 연구" },
    day3: { title: "호그벡 디멘시아 빌리지 관계자 가이디드 기술 투어", desc: "의료 장비가 드러나지 않도록 설계된 생활 중심형 인테리어 및 행동 케어 전략 참관" }
  },

  // --- GERMANY ---
  "germany_smartcity": {
    title: "독일 스마트 모빌리티 및 친환경 지능형 도시 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "베를린 교통공사 (BVG) 및 스마트 시티국",
        desc: "통합 모빌리티 플랫폼 'Jelbi' 구축 사례 및 자율주행 라스트마일 대중교통 인프라 연계 법안 논의 워크숍.",
        feeOffset: 0
      },
      {
        name: "뮌헨 도시 교통 계획청 (Mobility Referat)",
        desc: "뮌헨 중심지 차량 억제(Car-Free Zone) 정책 및 보행자·자전거 친화형 친환경 도심 교통 모델 간담회.",
        feeOffset: 1700000
      },
      {
        name: "연방 교통 디지털 기반시설부 (BMDV)",
        desc: "독일 전역 통합 교통 패스(Deutschlandticket) 도입 전산 연동망 정책 및 국토 균형 발전 기획 브리핑.",
        feeOffset: -900000
      }
    ],
    fieldTrips: [
      {
        name: "EUREF-Campus 친환경 지능형 스마트 혁신 단지",
        desc: "가스 저장고 부지를 스마트 에코 캠퍼스로 개조하여 150개 이상의 에너지/모빌리티 기업이 협업하는 리빙랩 단지 참관.",
        costOffsetPerPerson: 0
      },
      {
        name: "베를린 남부 알드러스호프 (Adlershof) 과학기술도시",
        desc: "스마트 마이크로그리드 열병합 발전 장치 및 자율주행 셔틀 노선 스마트 연동 관제실 기술 시찰.",
        costOffsetPerPerson: 40000
      },
      {
        name: "카를스루에 통합 노면 전차 (Tram-Train) 환승 허브",
        desc: "기존 철도 선로와 도심 트램 라인을 하이브리드로 주행해 외곽 주민 편의를 획기적으로 개선한 교통 공학 투어.",
        costOffsetPerPerson: -20000
      }
    ],
    day1: { title: "베를린 공항 입국 및 현지 세미나", desc: "호텔 체크인 및 독일의 스마트 시티 및 녹색 모빌리티 정책 개요 강연" },
    day2: { title: "베를린 교통공사(BVG) Jelbi 통합 센터 방문", desc: "공유 자전거, 킥보드, 전동 셔틀을 결합한 통합 MaaS 요금제 및 운용 허브 관람" },
    day3: { title: "EUREF-Campus 테크니컬 마스터플랜 가이딩 투어", desc: "자가 열병합 발전소, 마이크로그리드 인공지능 제어 센터, 전기차 무선 충전 구역 시찰" }
  },
  "germany_agriculture": {
    title: "독일 정밀 농업 기술 및 친환경 바이오에너지 농가 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "독일 농림식품부 (BMEL) 산하 연구원",
        desc: "친환경 경작 면적 확대에 따른 화학 비료 절감 정책과 바이오가스 연계 순환형 농업 보조금 제도 안내 설명회.",
        feeOffset: 0
      },
      {
        name: "독일 농업 협회 (DLG)",
        desc: "세계 최대 농기계 박람회(Agritechnica) 주관사의 지속 가능한 정밀 영농 기술 테스트 및 인증 표준 미팅.",
        feeOffset: 2000000
      },
      {
        name: "호엔하임 대학 농공학 연구소 (Hohenheim)",
        desc: "식물성 대체 단백질 재배 기술 및 잡초 제거 AI 자동 제어 소형 농업 로봇 실증 연구실 미팅.",
        feeOffset: -1000000
      }
    ],
    fieldTrips: [
      {
        name: "아그라비스 (Agravis) 정밀 농업 기술 센터",
        desc: "트랙터 부착형 센서 및 위성 데이터를 연동한 파종·시비 정밀 제어 시스템과 대체 농업 장비 구동 시연 견학.",
        costOffsetPerPerson: 0
      },
      {
        name: "작센주 바이오가스 발전 순환 농가 단지",
        desc: "농업 폐기물 및 축산 분뇨를 소화해 메탄가스로 자가 전력을 생산하고, 소화 액비를 밭에 다시 뿌리는 에코 사이클링 시찰.",
        costOffsetPerPerson: 50000
      },
      {
        name: "라인란트 스마트 온실 테스트 필드",
        desc: "빗물 순환 정화 장치와 친환경 곤충 천적 시스템으로 토마토를 대량 재배하는 지능형 유리온실 견학.",
        costOffsetPerPerson: -15000
      }
    ],
    day1: { title: "프랑크푸르트 입국 및 정밀농업 연수 개시 회의", desc: "농가 에너지 자립과 정밀 기계화 기술 발전사 이해 세션" },
    day2: { title: "BMEL 정책 담당관 미팅 및 농업 디지털화 간담회", desc: "농업 데이터 주권 확보를 위한 가이아-X 프로젝트 및 농기계 표준 통신 프로토콜(ISOBUS) 보급 사례 분석" },
    day3: { title: "Agravis 연구원 미팅 및 실시간 멀티 센서 측정 트랙터 참관", desc: "필드 내 질소 수치에 따른 비료 살포 자동 조절 솔루션 검증" }
  },
  "germany_energy": {
    title: "독일 에너지 전환(Energiewende) 및 탄소 중립 리빙랩 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "독일 연방경제기후보호부 (BMWK)",
        desc: "원전 폐쇄에 따른 재생 에너지 공급 정책 및 재생에너지 연동 송배전 선로 스마트 제어 법률 제정 관련 토의.",
        feeOffset: 0
      },
      {
        name: "독일 연방 네트워크청 (BNetzA)",
        desc: "남부 전력 수요지로 전력을 전달하는 장거리 초고압 송전선로(SuedLink) 정책 조율 및 규제 완화 관련 회의.",
        feeOffset: 2500000
      },
      {
        name: "독일 태양광 에너지 협회 (BSW-Solar)",
        desc: "가정용 태양광 인센티브(발전차액지원제도) 개편 전략 및 ESS 배터리 화재 예방 건축 안전 등재 기준 자문.",
        feeOffset: -1200000
      }
    ],
    fieldTrips: [
      {
        name: "펠트하임 (Feldheim) 에너지 완전 자립형 에너지 자율 마을",
        desc: "마을 주민들이 풍력, 바이오가스, 태양광, ESS를 직접 소유하고 자체 전력망을 구축하여 100% 에너지 자급자족을 실현한 현장 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "비텐베르크 그린수소 암모니아 공장",
        desc: "바스프(BASF) 화학 공업 단지 내 수소 기반 친환경 암모니아 생산 공정 파일럿 라인 참관 및 테크니컬 회의.",
        costOffsetPerPerson: 60000
      },
      {
        name: "아우크스부르크 친환경 고효율 수력 발전 보",
        desc: "생태 하천 물고기 이동용 자연 통로를 확보한 친환경 수력 발전 보 설비 및 다중 유량 제어 밸브 구동 시찰.",
        costOffsetPerPerson: -25000
      }
    ],
    day1: { title: "베를린 입국 및 독일의 탈탄소 기후 에너지 정책 설명회", desc: "연수 자료 배포 및 기후 보호 법안 실무 매뉴얼 학습" },
    day2: { title: "BMWK 연방 부처 공식 방문 및 기후 정책 협의", desc: "지역 난방 네트워크 친환경 전환 전략 및 탄소 국경 조정 제도(CBAM) 대응 현황 정책 미팅" },
    day3: { title: "펠트하임 에너지 자립 마을 현장 오너 미팅 및 가이딩", desc: "독자 전력망 구성에 따른 규제 완화 과정과 대용량 배터리 시스템 구축 모델 분석" }
  },
  "germany_healthcare": {
    title: "독일 디지털 헬스케어 및 처방 앱 정책 혁신 연수",
    duration: "5박 7일 추천",
    institutions: [
      {
        name: "독일 연방보건부 (BMG)",
        desc: "세계 최초의 의사 처방용 디지털 헬스 앱(DiGA) 인허가 및 공공 건강보험 적용 등재 프로세스 공식 워크숍.",
        feeOffset: 0
      },
      {
        name: "독일 연방의약품의료기기연구원 (BfArM)",
        desc: "디지털 건강 애플리케이션의 유효성, 데이터 보안성, 사용성 기술 규격 적합도 판정 프로세스 실무 대담.",
        feeOffset: 1800000
      },
      {
        name: "독일 전자보건 추진 연대 (gematik)",
        desc: "공공 전자 처방전(e-Rezept) 및 전자 의료기록카드(ePA) 전산 보안 네트워크 관리 규정 자문 미팅.",
        feeOffset: -800000
      }
    ],
    fieldTrips: [
      {
        name: "샤리테 (Charité) 베를린 대학병원 디지털 헬스 허브",
        desc: "유럽 최대 규모의 대학병원인 샤리테가 운영하는 인공지능 기반 임상 보조 의사 결정 시스템 및 모바일 모니터링 연구센터 견학.",
        costOffsetPerPerson: 0
      },
      {
        name: "하이델베르크 디지털 메디컬 테크 파크",
        desc: "의료 기기와 모바일 환자 데이터를 연결하는 바이오 센서 개발 스타트업 리빙랩 구역 및 임상 기기 전시관 시찰.",
        costOffsetPerPerson: 45000
      },
      {
        name: "베를린 시립 노인 요양 스마트 돌봄 실증룸",
        desc: "낙상 감지 센서 및 스마트 침대 모니터링 시스템을 공공 요양원에 적용한 배리어 프리 주거용 IoT 시설 견학.",
        costOffsetPerPerson: -15000
      }
    ],
    day1: { title: "베를린 입국 및 독일 연방 의료 급여 제도 설명회", desc: "전용 차량 픽업 및 디지털 보건 연수 목표 재정립" },
    day2: { title: "BMG 디지털 의료 혁신국 공식 간담회 및 네트워킹", desc: "디지털 건강 애플리케이션 등재 가이드라인 및 환자 개인정보 보호 규정(GDPR) 의료 적용 사례 분석" },
    day3: { title: "Charité 대학병원 디지털 치료 혁신 센터 현장 세미나", desc: "원격 진료 플랫폼 및 스마트 웨어러블 분석 모듈 실시간 임상 테스트 시연 시찰" }
  },

  // --- UNITED STATES ---
  "usa_smartcity": {
    title: "미국 뉴욕 스마트 도시 데이터 연계 및 재난 대응 정책 연수",
    duration: "6박 8일 추천",
    institutions: [
      {
        name: "뉴욕시 기술혁신청 (NYC OTI)",
        desc: "시 전역의 IoT 센서 데이터를 통합하여 치안, 환경, 대중교통 문제를 해결하는 'LinkNYC' 인프라 및 오픈 데이터 공유 포털 정책 미팅.",
        feeOffset: 0
      },
      {
        name: "뉴욕시 국토안보재난관리청 (NYC EM)",
        desc: "해수면 상승 대비 침수 대피 정보 시스템 및 기후 재해 조기 감지 스마트 통합 상황실(EOC) 공식 방문.",
        feeOffset: 2500000
      },
      {
        name: "코넬 테크 (Cornell Tech) 루즈벨트 아일랜드 연구소",
        desc: "산학 연계 뉴욕 스마트 도시 센서 연동 연구팀 전문가 브리핑 및 혁신 인재 육성 정책 라운드테이블.",
        feeOffset: -1200000
      }
    ],
    fieldTrips: [
      {
        name: "허드슨 야드 (Hudson Yards) 스마트 대도시 개발구역",
        desc: "인프라 전체가 계측 센서와 고성능 커넥티드 통신망으로 설계되어 열섬 현상, 보행자 흐름을 수치화하는 첨단 스마트 타운 견학.",
        costOffsetPerPerson: 0
      },
      {
        name: "브루클린 네이비 야드 (Brooklyn Navy Yard) 도시 제조 허브",
        desc: "구 해군 기지를 신산업 스타트업 테크 단지로 재생시킨 지능형 친환경 마이크로그리드 자립 건물 시찰.",
        costOffsetPerPerson: 50000
      },
      {
        name: "뉴욕 센트럴 파크 도심 수자원 보존 지능형 배수 시설",
        desc: "홍수 예방을 위한 우수 분산 저류조 및 토양 정화 수분 센서를 원격 모니터링하는 현장 엔지니어링 투어.",
        costOffsetPerPerson: -20000
      }
    ],
    day1: { title: "뉴욕 존F케네디 공항 입국 및 현지 브리핑", desc: "전용 버스 탑승 후 맨해튼 호텔 이동 및 미국 도시 정책 개론 강독" },
    day2: { title: "NYC OTI 본사 스마트 도시 통합 관제국 간담회", desc: "공공 와이파이 키오스크 설치 및 공공 정보 취약 계층 지원 스마트 인프라 운영 법규 청취" },
    day3: { title: "허드슨 야드 스마트 마이크로그리드 및 계측 센터 시찰", desc: "대규모 복합 용도 단지의 폐기물 공기 흡입 수송관 장치 및 전력 자급 설비 탐방" }
  },
  "usa_agriculture": {
    title: "미국 실리콘밸리 애그테크(AgTech) 및 스마트 푸드 혁신 연수",
    duration: "6박 8일 추천",
    institutions: [
      {
        name: "UC 데이비스 (UC Davis) 농업 혁신 연구소",
        desc: "세계 정상급 농업 기술 대학의 연구진과의 위성 관측 기반 가뭄 대처 관개 시스템 및 토양 미생물학 기반 농산물 안전 정책 학술 회의.",
        feeOffset: 0
      },
      {
        name: "미국 농무부 서부 연구소 (USDA-ARS)",
        desc: "기후 적응 신품종 특허 정책 및 종자 정보 빅데이터 인프라 구축 공공 가이드라인 전문가 면담.",
        feeOffset: 2400000
      },
      {
        name: "실리콘밸리 농업 벤처 액셀러레이터 (AgFunder)",
        desc: "식품 물류 자동화, 지능형 농업 로봇 산업 투자 유치 프로세스 및 스타트업 연계 제도 브리핑 세미나.",
        feeOffset: -1000000
      }
    ],
    fieldTrips: [
      {
        name: "플렌티 (Plenty) 샌프란시스코 첨단 스마트 실내 팜",
        desc: "인공지능, 특허 조명 스펙트럼, 다축 수직 로봇 자동화를 결합하여 농업 생산성을 350배 향상시킨 첨단 애그테크 공장 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "나파 밸리 테크 융합 지능형 와이너리",
        desc: "토양 습도 및 일조량 분석 드론을 띄워 작물 성장을 AI로 분석하고 무인 수확 기계로 재배하는 첨단 포도밭 견학.",
        costOffsetPerPerson: 55000
      },
      {
        name: "싱크 블루 스마트 팜 (Sync Blue Hydroponics)",
        desc: "컨테이너 형태의 모듈형 자동 수경재배 기기를 보급하는 실리콘밸리 도심 가공 공장 및 소프트웨어 제어실 참관.",
        costOffsetPerPerson: -20000
      }
    ],
    day1: { title: "샌프란시스코 공항 입국 및 현지 오리엔테이션", desc: "호텔 체크인 및 실리콘밸리 애그테크 투자 생태계 동향 안내" },
    day2: { title: "UC 데이비스 정밀농업 연구센터 공식 학술 워크숍", desc: "농장 단위 기상 정보 실시간 인지 및 드론 열화상 카메라를 활용한 병충해 차단 방제 설계 논의" },
    day3: { title: "Plenty AgTech 수직 공장 현장 견학 및 개발 이사 미팅", desc: "작물별 머신러닝 모니터링 모델 설계 및 고밀도 파종 실내 환경 제어기 시연 관람" }
  },
  "usa_energy": {
    title: "미국 캘리포니아 에너지 위원회 친환경 그리드 & 탄소 포집 연수",
    duration: "6박 8일 추천",
    institutions: [
      {
        name: "캘리포니아 에너지 위원회 (CEC)",
        desc: "2045년 재생에너지 100% 달성을 위한 그리드 인프라 현대화 및 가상발전소(VPP) 연계 주택용 에너지 규제 정책 포럼.",
        feeOffset: 0
      },
      {
        name: "로렌스 버클리 국립연구소 (LBNL)",
        desc: "미국 연방 지정 미래 청정에너지 및 에너지 고효율 빌딩 머티리얼 실증 설비 투어와 책임 연구진 미팅.",
        feeOffset: 3000000
      },
      {
        name: "샌프란시스코 탄소포집 지원 재단 (CCS)",
        desc: "공공 대기정화 탄소 포집 장비 설치 인센티브 및 미세 가스 배출 규제 준수 법안 실무 정책 대담.",
        feeOffset: -1500000
      }
    ],
    fieldTrips: [
      {
        name: "테슬라 라스롭 메가팩토리 (Tesla Megafactory) ESS 단지",
        desc: "유틸리티 규모의 상업용 배터리 저장 장치인 'MegaPack' 제조 인프라 및 전력망 연계 계통 안정화 핵심 제어 모듈 시찰.",
        costOffsetPerPerson: 0
      },
      {
        name: "실리콘밸리 플러그파워 (Plug Power) 그린 수소 공급 충전소",
        desc: "그린 수소를 액화하여 지게차 및 수소 대형 트럭에 신속 고압 충전하는 장치와 누출 감지 원격 센서 모듈 관람.",
        costOffsetPerPerson: 45000
      },
      {
        name: "샌프란시스코 해안 조력 및 그린 윈드 발전 콤플렉스",
        desc: "금문교 북부 연안에 조성된 저소음 바람 터빈 테스트 타워 및 파도 압력을 전력으로 바꾸는 조력 기술 설명 참관.",
        costOffsetPerPerson: -10000
      }
    ],
    day1: { title: "샌프란시스코 입국 및 캘리포니아 에너지 분산망 워크숍", desc: "에너지 전환을 위한 연방 보조금 수혜(IRA 법안) 세무 전문가 강연 청취" },
    day2: { title: "CEC 새크라멘토 본부 주정부 전력 전환 기획국 미팅", desc: "태양광 주택 의무화 조례 및 피크 부하 제어 가상발전소(VPP) 인센티브 법안 분석" },
    day3: { title: "메가에너지 저장 단지 현장 참관 및 기술 협의회", desc: "대규모 재생에너지 단지의 주파수 조절 장치 기능 및 시스템 안전 관리 기준 시찰" }
  },
  "usa_healthcare": {
    title: "미국 보스턴 바이오 클러스터 및 디지털 보건 정밀 의료 연수",
    duration: "6박 8일 추천",
    institutions: [
      {
        name: "하버드 의과대학 협력 디지털 헬스케어 연구소",
        desc: "정밀 의료 구현을 위한 유전체 데이터 분석 플랫폼 활용법 및 FDA 혁신 의료기기 지정(BDD) 신속 심사 제도 미팅.",
        feeOffset: 0
      },
      {
        name: "매사추세츠 종합병원 (MGH) 바이오 브릿지 연구원",
        desc: "실시간 입원 환자 생체 징후 무선 연동 플랫폼 기술 및 병원 내 원격 케어 중앙 통제실 시스템 세미나.",
        feeOffset: 2800000
      },
      {
        name: "보스턴 보건행정청 복지지원처",
        desc: "취약 계층 실버 세대를 위한 모바일 헬스 기기 임대 바우처 예산 구성 및 홈케어 간호 연계 정책 간담회.",
        feeOffset: -1000000
      }
    ],
    fieldTrips: [
      {
        name: "보스턴 바이오랩스 스타트업 인큐베이터 (LabCentral)",
        desc: "글로벌 제약사와 공유 연구시설 및 유망 바이오벤처가 한 자리에 모여 신약을 공동 연구하는 오픈 이노베이션 인프라 벤치마킹.",
        costOffsetPerPerson: 0
      },
      {
        name: "웰컴 디지털 헬스 전시 및 스마트 룸 데모 센터",
        desc: "지능형 센서와 음성 제어를 활용하여 장애인 및 초고령 환자가 자립 생활을 수행하는 스마트 요양 하우스 시범룸 관람.",
        costOffsetPerPerson: 40000
      },
      {
        name: "케임브리지 혁신 센터 (CIC) 디지털 웰니스 라운지",
        desc: "바이오 센서 웨어러블 디바이스 스타트업들의 실시간 심전도 계측용 시연 부스 및 테스트실 참관.",
        costOffsetPerPerson: -15000
      }
    ],
    day1: { title: "보스턴 로건 공항 입국 및 보스턴 바이오 생태계 브리핑", desc: "호텔 체크인 및 세계 최대 바이오 클러스터 연수 일정 안내" },
    day2: { title: "하버드 메디컬 디지털 헬스랩 공식 방문 세미나", desc: "웨어러블 환자 케어 솔루션 임상적 유효성 검증 모델 및 공공 보험 지원 범위 토론" },
    day3: { title: "LabCentral 공유형 실험실 연구 허브 시찰 및 입주 심사 설명회", desc: "초기 벤처를 위한 최첨단 시퀀싱 장비 공유 모델 및 다국적 제약사 투자 펀드 연계 가이드북 조사" }
  }
};

// Pricing Parameters based on Country
const pricingParameters = {
  singapore: {
    baseFee: 4500000,
    landCost: 1200000,
    airfare: 900000,
    translationFee: 1500000
  },
  netherlands: {
    baseFee: 6000000,
    landCost: 1800000,
    airfare: 1600000,
    translationFee: 2000000
  },
  germany: {
    baseFee: 6500000,
    landCost: 1900000,
    airfare: 1700000,
    translationFee: 2500000
  },
  usa: {
    baseFee: 7000000,
    landCost: 2200000,
    airfare: 2100000,
    translationFee: 3000000
  }
};

// Global Current State Store
let currentPlanningData = {
  country: "singapore",
  headcount: 20,
  timing: "2026-Q3",
  topic: "smartcity"
};

// User edits for selected options & custom timeline/invoice items
let selectedInstIndex = 0;
let selectedFieldIndex = 0;
let customTimeline = {
  day1: { title: "", desc: "" },
  day2: { title: "", desc: "" },
  day3: { title: "", desc: "" }
};
let customInvoiceItems = []; // Array of objects: { name, qty, price, total }

// Initialize listeners on DOM load
document.addEventListener("DOMContentLoaded", () => {
  initScrolledHeader();
  initFormListeners();
  initModalListeners();
  
  // Set up custom UI interactive bindings (Inline Edit and Alts click listeners)
  initInteractiveDashboard();
  
  // Load default simulated results on initial page load
  updateSimulationResults(false);
});

// 1. Header scroll effect
function initScrolledHeader() {
  const header = document.getElementById("main-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// 2. Planning Form Event Handlers
function initFormListeners() {
  const submitBtn = document.getElementById("submit-plan-btn");
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      // Fetch user inputs
      const countryInput = document.getElementById("country").value;
      const headcountInput = parseInt(document.getElementById("headcount").value, 10) || 20;
      const timingInput = document.getElementById("timing").value;
      const topicInput = document.getElementById("topic").value;
      
      // Update global state
      currentPlanningData = {
        country: countryInput,
        headcount: headcountInput,
        timing: timingInput,
        topic: topicInput
      };
      
      // Reset swap options and custom selections when generating new search
      selectedInstIndex = 0;
      selectedFieldIndex = 0;
      customInvoiceItems = [];
      
      // Update results with loader overlay
      updateSimulationResults(true);
    });
  }
}

// 3. Update Results Cards & Estimates (Simulation)
function updateSimulationResults(showLoader = true) {
  const overlay = document.getElementById("loading-overlay");
  
  if (showLoader && overlay) {
    overlay.classList.add("active");
    
    // Simulate API match response in 800ms
    setTimeout(() => {
      // Fetch data template and load into custom timeline
      const key = `${currentPlanningData.country}_${currentPlanningData.topic}`;
      const data = programDatabase[key] || programDatabase[`${currentPlanningData.country}_smartcity`] || programDatabase["singapore_smartcity"];
      
      customTimeline.day1 = { title: data.day1.title, desc: data.day1.desc };
      customTimeline.day2 = { title: data.day2.title, desc: data.day2.desc };
      customTimeline.day3 = { title: data.day3.title, desc: data.day3.desc };
      
      renderDOMData();
      overlay.classList.remove("active");
      
      // Smooth scroll to results
      const resContainer = document.getElementById("result-container");
      if (resContainer) {
        const offset = 100;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = resContainer.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth"
        });
      }
    }, 800);
  } else {
    // Initial load without overlay
    const key = `${currentPlanningData.country}_${currentPlanningData.topic}`;
    const data = programDatabase[key] || programDatabase[`${currentPlanningData.country}_smartcity`] || programDatabase["singapore_smartcity"];
    customTimeline.day1 = { title: data.day1.title, desc: data.day1.desc };
    customTimeline.day2 = { title: data.day2.title, desc: data.day2.desc };
    customTimeline.day3 = { title: data.day3.title, desc: data.day3.desc };
    renderDOMData();
  }
}

// 4. Injects variables to HTML elements
function renderDOMData() {
  const key = `${currentPlanningData.country}_${currentPlanningData.topic}`;
  const data = programDatabase[key] || programDatabase[`${currentPlanningData.country}_smartcity`] || programDatabase["singapore_smartcity"];
  const pricing = pricingParameters[currentPlanningData.country] || pricingParameters["singapore"];
  
  // Active institution/field trip from indexes
  const inst = data.institutions[selectedInstIndex] || data.institutions[0];
  const field = data.fieldTrips[selectedFieldIndex] || data.fieldTrips[0];
  
  // Main title
  document.getElementById("res-main-title").innerText = data.title;
  document.getElementById("res-duration").innerText = data.duration;
  
  // Institution card
  document.getElementById("res-inst-name").innerText = inst.name;
  document.getElementById("res-inst-desc").innerText = inst.desc;
  
  // Field trip card
  document.getElementById("res-field-name").innerText = field.name;
  document.getElementById("res-field-desc").innerText = field.desc;
  
  // Timeline nodes (Load from custom editable timeline)
  document.getElementById("res-d1-title").innerText = customTimeline.day1.title;
  document.getElementById("res-d1-desc").innerText = customTimeline.day1.desc;
  
  document.getElementById("res-d2-title").innerText = customTimeline.day2.title;
  document.getElementById("res-d2-desc").innerText = customTimeline.day2.desc;
  
  document.getElementById("res-d3-title").innerText = customTimeline.day3.title;
  document.getElementById("res-d3-desc").innerText = customTimeline.day3.desc;
  
  // Draw Institution & Field alternatives selector widgets
  renderAltSelectors(data);
  
  // Calculate price dynamically incorporating offsets from chosen swaps
  const headcount = currentPlanningData.headcount;
  
  // Pricing offsets
  const instOffset = inst.feeOffset;
  const fieldOffsetTotal = field.costOffsetPerPerson * headcount;
  
  const baseFee = pricing.baseFee + instOffset;
  const translationFee = pricing.translationFee;
  const landTotal = (pricing.landCost) * headcount + fieldOffsetTotal;
  const airfareTotal = pricing.airfare * headcount;
  
  const totalPrice = baseFee + translationFee + landTotal + airfareTotal;
  const perPersonPrice = Math.floor(totalPrice / headcount);
  
  // Convert country code to Korean label for estimate banner
  const countryNameK = {
    singapore: "싱가포르",
    netherlands: "네덜란드",
    germany: "독일",
    usa: "미국"
  }[currentPlanningData.country];
  
  // Update UI Pricing Card
  document.getElementById("res-invoice-title").innerText = `${countryNameK} 정책 연수 (${headcount}명 기준) 예상 견적`;
  document.getElementById("res-total-price").innerText = formatCurrency(totalPrice);
  document.getElementById("res-per-person").innerText = `(1인당 ${formatCurrency(perPersonPrice)})`;
}

// Format number to Korean Won style string
function formatCurrency(amount) {
  return amount.toLocaleString("ko-KR") + "원";
}

// Render Swap buttons in Institution / Field Trip Cards
function renderAltSelectors(data) {
  const instCard = document.getElementById("inst-card");
  const fieldCard = document.getElementById("field-card");
  
  // Remove existing swap containers if they exist to prevent duplication
  const oldInstSwap = instCard.querySelector(".swap-control-panel");
  if (oldInstSwap) oldInstSwap.remove();
  const oldFieldSwap = fieldCard.querySelector(".swap-control-panel");
  if (oldFieldSwap) oldFieldSwap.remove();
  
  // Create Inst Swap HTML
  const instSwapPanel = document.createElement("div");
  instSwapPanel.className = "swap-control-panel";
  instSwapPanel.style.marginTop = "12px";
  instSwapPanel.style.paddingTop = "8px";
  instSwapPanel.style.borderTop = "1px dashed var(--border-medium)";
  
  let instOptionsHtml = `<div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); margin-bottom: 5px;">공식 방문기관 교체 옵션:</div>`;
  data.institutions.forEach((item, index) => {
    const activeClass = (index === selectedInstIndex) ? "btn-active-swap" : "";
    const diffText = item.feeOffset === 0 ? "(기본)" : (item.feeOffset > 0 ? `(+${(item.feeOffset/10000).toLocaleString()}만원)` : `(${(item.feeOffset/10000).toLocaleString()}만원)`);
    instOptionsHtml += `
      <button type="button" class="btn-swap-item ${activeClass}" onclick="swapInstitution(${index})" style="font-size:0.75rem; padding: 4px 8px; margin-right: 4px; margin-bottom:4px; border: 1px solid var(--border-medium); background-color: ${index === selectedInstIndex ? "var(--color-secondary)" : "white"}; color: ${index === selectedInstIndex ? "white" : "var(--text-body)"}; cursor:pointer; border-radius:3px;">
        Alt ${index + 1} ${diffText}
      </button>
    `;
  });
  instSwapPanel.innerHTML = instOptionsHtml;
  instCard.insertBefore(instSwapPanel, instCard.querySelector(".result-card-footer"));
  
  // Create Field Swap HTML
  const fieldSwapPanel = document.createElement("div");
  fieldSwapPanel.className = "swap-control-panel";
  fieldSwapPanel.style.marginTop = "12px";
  fieldSwapPanel.style.paddingTop = "8px";
  fieldSwapPanel.style.borderTop = "1px dashed var(--border-medium)";
  
  let fieldOptionsHtml = `<div style="font-size: 0.75rem; font-weight: 700; color: var(--text-muted); margin-bottom: 5px;">현장 견학지 교체 옵션:</div>`;
  data.fieldTrips.forEach((item, index) => {
    const activeClass = (index === selectedFieldIndex) ? "btn-active-swap" : "";
    const diffText = item.costOffsetPerPerson === 0 ? "(기본)" : (item.costOffsetPerPerson > 0 ? `(+${(item.costOffsetPerPerson/1000).toLocaleString()}천원/인)` : `(${(item.costOffsetPerPerson/1000).toLocaleString()}천원/인)`);
    fieldOptionsHtml += `
      <button type="button" class="btn-swap-item ${activeClass}" onclick="swapFieldTrip(${index})" style="font-size:0.75rem; padding: 4px 8px; margin-right: 4px; margin-bottom:4px; border: 1px solid var(--border-medium); background-color: ${index === selectedFieldIndex ? "var(--color-secondary)" : "white"}; color: ${index === selectedFieldIndex ? "white" : "var(--text-body)"}; cursor:pointer; border-radius:3px;">
        Alt ${index + 1} ${diffText}
      </button>
    `;
  });
  fieldSwapPanel.innerHTML = fieldOptionsHtml;
  fieldCard.insertBefore(fieldSwapPanel, fieldCard.querySelector(".result-card-footer"));
}

// Global functions for swap onclick events
window.swapInstitution = function(index) {
  selectedInstIndex = index;
  renderDOMData();
};

window.swapFieldTrip = function(index) {
  selectedFieldIndex = index;
  renderDOMData();
};

// 5. Interactive Dashboard Controls (Inline Edit initialization)
function initInteractiveDashboard() {
  const timelineFlow = document.getElementById("res-timeline");
  
  // Delegate click for inline editing of day titles and descriptions
  timelineFlow.addEventListener("click", (e) => {
    const target = e.target;
    
    // Check if target is a title or description that we want to make editable
    if (target.id && (target.id.startsWith("res-d1-") || target.id.startsWith("res-d2-") || target.id.startsWith("res-d3-"))) {
      if (target.tagName.toLowerCase() === "input" || target.tagName.toLowerCase() === "textarea") return;
      
      const originalText = target.innerText;
      const originalTagName = target.tagName;
      const originalId = target.id;
      
      // Determine day and field type (title or desc)
      const parts = originalId.split("-");
      const day = parts[1]; // e.g. 'd1', 'd2', 'd3'
      const type = parts[2]; // e.g. 'title', 'desc'
      
      // Transform element into input/textarea
      let inputElement;
      if (type === "title") {
        inputElement = document.createElement("input");
        inputElement.type = "text";
        inputElement.style.width = "100%";
        inputElement.style.fontWeight = "600";
        inputElement.style.padding = "4px 8px";
        inputElement.style.border = "1px solid var(--color-secondary)";
        inputElement.style.borderRadius = "3px";
        inputElement.style.fontSize = "0.9rem";
      } else {
        inputElement = document.createElement("textarea");
        inputElement.rows = 2;
        inputElement.style.width = "100%";
        inputElement.style.padding = "4px 8px";
        inputElement.style.border = "1px solid var(--color-secondary)";
        inputElement.style.borderRadius = "3px";
        inputElement.style.fontSize = "0.8rem";
        inputElement.style.resize = "vertical";
      }
      
      inputElement.value = originalText;
      
      // Replace target element with input element
      target.parentNode.replaceChild(inputElement, target);
      inputElement.focus();
      
      // Finish edit helper function
      const finishEditing = () => {
        const newText = inputElement.value.trim() || originalText;
        
        // Recreate original element
        const updatedElement = document.createElement(originalTagName);
        updatedElement.id = originalId;
        updatedElement.className = target.className;
        updatedElement.innerText = newText;
        
        // Save to custom timeline data model
        const dayKey = day === "d1" ? "day1" : (day === "d2" ? "day2" : "day3");
        customTimeline[dayKey][type] = newText;
        
        inputElement.parentNode.replaceChild(updatedElement, inputElement);
      };
      
      // Save on blur or enter key
      inputElement.addEventListener("blur", finishEditing);
      if (type === "title") {
        inputElement.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            inputElement.blur();
          }
        });
      }
    }
  });
}

// 6. Modal Handling
function initModalListeners() {
  const contactModal = document.getElementById("contact-modal");
  const invoiceModal = document.getElementById("invoice-modal");
  
  // Open Contact Modal
  const openContactBtns = document.querySelectorAll(".open-contact-modal");
  openContactBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (contactModal) contactModal.classList.add("active");
    });
  });
  
  // Close Contact Modal
  const closeContactBtn = document.getElementById("close-contact-modal");
  const cancelContactBtn = document.getElementById("cancel-contact-btn");
  if (closeContactBtn) {
    closeContactBtn.addEventListener("click", () => contactModal.classList.remove("active"));
  }
  if (cancelContactBtn) {
    cancelContactBtn.addEventListener("click", () => contactModal.classList.remove("active"));
  }
  
  // Submit Contact Form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const inst = document.getElementById("c-institution").value;
      const name = document.getElementById("c-name").value;
      
      alert(`${inst} ${name}님, 성공적으로 상담 문의가 접수되었습니다. 24시간 이내에 연수 매니저가 이메일 및 전송된 번호로 답변 드리겠습니다!`);
      contactForm.reset();
      contactModal.classList.remove("active");
    });
  }
  
  // Generate & Open Invoice Modal
  const genInvoiceBtn = document.getElementById("gen-invoice-btn");
  if (genInvoiceBtn) {
    genInvoiceBtn.addEventListener("click", () => {
      populateInvoicePaper();
      if (invoiceModal) invoiceModal.classList.add("active");
    });
  }
  
  // Close Invoice Modal
  const closeInvoiceBtn = document.getElementById("close-invoice-modal");
  const confirmInvoiceBtn = document.getElementById("invoice-confirm-btn");
  if (closeInvoiceBtn) {
    closeInvoiceBtn.addEventListener("click", () => invoiceModal.classList.remove("active"));
  }
  if (confirmInvoiceBtn) {
    confirmInvoiceBtn.addEventListener("click", () => invoiceModal.classList.remove("active"));
  }
  
  // Close modals when clicking outside modal-content
  window.addEventListener("click", (e) => {
    if (e.target === contactModal) {
      contactModal.classList.remove("active");
    }
    if (e.target === invoiceModal) {
      invoiceModal.classList.remove("active");
    }
  });
}

// 7. Populate Invoice Paper with current configurations & handle dynamic line items
function populateInvoicePaper() {
  const key = `${currentPlanningData.country}_${currentPlanningData.topic}`;
  const data = programDatabase[key] || programDatabase[`${currentPlanningData.country}_smartcity`] || programDatabase["singapore_smartcity"];
  const pricing = pricingParameters[currentPlanningData.country] || pricingParameters["singapore"];
  
  const inst = data.institutions[selectedInstIndex] || data.institutions[0];
  const field = data.fieldTrips[selectedFieldIndex] || data.fieldTrips[0];
  
  const headcount = currentPlanningData.headcount;
  const baseFee = pricing.baseFee + inst.feeOffset;
  const translationFee = pricing.translationFee;
  const landTotal = (pricing.landCost) * headcount + (field.costOffsetPerPerson * headcount);
  const airfareTotal = pricing.airfare * headcount;
  
  // Calculate primary items sum
  const primarySum = baseFee + translationFee + landTotal + airfareTotal;
  
  // Date format YYYY-MM-DD
  const today = new Date();
  const dateStr = today.toISOString().substring(0, 10);
  
  // Document header mapping
  document.getElementById("inv-rec-name").innerText = "글로벌 정책 연수단 귀중";
  document.getElementById("inv-date").innerText = dateStr;
  document.getElementById("inv-prog-name").innerText = data.title;
  
  // Clear any existing custom rows before injecting to prevent duplications
  const invoiceTableBody = document.querySelector(".invoice-paper-table tbody");
  
  // Let's reset the table to its base static items first
  const baseItemsHtml = `
    <tr>
      <td>해외 공식 방문기관 행정 대행 및 섭외비 (${inst.name})</td>
      <td class="number">1 식</td>
      <td class="number">${formatCurrency(baseFee)}</td>
      <td class="number">${formatCurrency(baseFee)}</td>
    </tr>
    <tr>
      <td>지상비 (호텔 2인1실, 전용 버스, 식사, 가이드, 도슨트 투어 포함)</td>
      <td class="number">${headcount} 명</td>
      <td class="number">${formatCurrency(pricing.landCost + field.costOffsetPerPerson)}</td>
      <td class="number">${formatCurrency(landTotal)}</td>
    </tr>
    <tr>
      <td>왕복 항공료 (국적기 일반석 기준, 텍스 포함)</td>
      <td class="number">${headcount} 명</td>
      <td class="number">${formatCurrency(pricing.airfare)}</td>
      <td class="number">${formatCurrency(airfareTotal)}</td>
    </tr>
    <tr>
      <td>비즈니스 전문 통역 및 기관 세미나 대관료</td>
      <td class="number">1 식</td>
      <td class="number">${formatCurrency(translationFee)}</td>
      <td class="number">${formatCurrency(translationFee)}</td>
    </tr>
  `;
  invoiceTableBody.innerHTML = baseItemsHtml;
  
  // Inject custom item rows (with delete buttons)
  let customSum = 0;
  customInvoiceItems.forEach((item, index) => {
    customSum += item.total;
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <span style="color: var(--color-secondary); font-weight:700; margin-right:5px;">[추가]</span>${item.name}
        <button type="button" class="btn-delete-row" onclick="deleteInvoiceRow(${index})" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:0.75rem; margin-left:10px; text-decoration:underline; font-family:inherit;">삭제</button>
      </td>
      <td class="number">${item.qty} 명</td>
      <td class="number">${formatCurrency(item.price)}</td>
      <td class="number">${formatCurrency(item.total)}</td>
    `;
    invoiceTableBody.appendChild(row);
  });
  
  // Append total row
  const totalSum = primarySum + customSum;
  const totalRow = document.createElement("tr");
  totalRow.className = "total-row";
  totalRow.innerHTML = `
    <td colspan="3">합 계 금 액 (공급가액 및 대행수수료 포함)</td>
    <td class="number">${formatCurrency(totalSum)}</td>
  `;
  invoiceTableBody.appendChild(totalRow);
  
  // Inject the custom row editor at the bottom of the invoice body
  injectCustomItemForm();
}

// Injects the "+ 품목 추가" inputs at the bottom of the invoice modal
function injectCustomItemForm() {
  const modalBody = document.querySelector("#invoice-modal .modal-body");
  
  // Check if form is already added
  const oldForm = modalBody.querySelector(".invoice-custom-editor-row");
  if (oldForm) oldForm.remove();
  
  // Create editor form
  const editorRow = document.createElement("div");
  editorRow.className = "invoice-custom-editor-row";
  editorRow.style.marginTop = "20px";
  editorRow.style.padding = "15px";
  editorRow.style.backgroundColor = "var(--bg-secondary)";
  editorRow.style.borderRadius = "8px";
  editorRow.style.border = "1px solid var(--border-medium)";
  
  editorRow.innerHTML = `
    <div style="font-size:0.8rem; font-weight:700; color:var(--color-primary); margin-bottom:10px; display:flex; align-items:center; gap:5px;">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color:var(--color-secondary)"><path d="M12 5v14M5 12h14"/></svg>
      예산 품목 추가하기 (기안 보고서용 추가 견적 커스텀)
    </div>
    <div style="display:grid; grid-template-columns: 2fr 1fr 1.5fr 1fr; gap:10px; align-items:end;">
      <div>
        <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:3px;">품명</label>
        <input type="text" id="add-inv-name" class="form-control" placeholder="예: 비즈니스 만찬 추가" style="padding:4px 8px; font-size:0.8rem;">
      </div>
      <div>
        <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:3px;">수량(명)</label>
        <input type="number" id="add-inv-qty" class="form-control" value="20" min="1" style="padding:4px 8px; font-size:0.8rem;">
      </div>
      <div>
        <label style="display:block; font-size:0.75rem; color:var(--text-muted); margin-bottom:3px;">단가(원)</label>
        <input type="number" id="add-inv-price" class="form-control" placeholder="50000" style="padding:4px 8px; font-size:0.8rem;">
      </div>
      <button type="button" class="btn btn-primary" onclick="addCustomInvoiceItem()" style="padding:6px; font-size:0.8rem; height:32px; display:flex; align-items:center; justify-content:center;">추가</button>
    </div>
  `;
  
  modalBody.appendChild(editorRow);
}

// Global functions for invoice modifications
window.addCustomInvoiceItem = function() {
  const nameInput = document.getElementById("add-inv-name").value.trim();
  const qtyInput = parseInt(document.getElementById("add-inv-qty").value, 10) || 1;
  const priceInput = parseInt(document.getElementById("add-inv-price").value, 10) || 0;
  
  if (!nameInput) {
    alert("품명을 입력해 주세요.");
    return;
  }
  
  if (priceInput <= 0) {
    alert("올바른 단가를 입력해 주세요.");
    return;
  }
  
  const newItem = {
    name: nameInput,
    qty: qtyInput,
    price: priceInput,
    total: qtyInput * priceInput
  };
  
  customInvoiceItems.push(newItem);
  
  // Re-populate and render invoice modal table
  populateInvoicePaper();
};

window.deleteInvoiceRow = function(index) {
  customInvoiceItems.splice(index, 1);
  populateInvoicePaper();
};
