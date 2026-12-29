/* =========================================================
 *  포트폴리오 데이터 파일
 *  - 이 파일만 수정하면 사이트 내용이 바뀝니다.
 *  - 이미지/영상 파일은 assets/images, assets/videos 에 넣고 경로로 참조하세요.
 *  - 원본 정리 문서: 바탕화면\1_작업 결과물\11_기타\포트폴리오 전체 정리.md
 * ========================================================= */

const PROFILE = {
  name: "박종균",
  role: "Unity Gameplay Programmer",
  tagline: "Unity C# 기반 인디게임 게임플레이 개발자. 남녀노소 모든 플레이어가 재미와 몰입을 느끼는 작품을 만듭니다.",
  about:
    "국립금오공과대학교 컴퓨터공학부에 재학 중인 클라이언트 게임플레이 프로그래머입니다. " +
    "기획서의 구조화된 서비스와 시스템을 기획 의도에 맞게, 효율을 고려하며, 리팩터링을 바탕으로 설계·구현하는 편입니다. " +
    "Claude AI를 활용한 팀 프로젝트를 선호하며, Unity와 C#을 주력으로 사용하고 Unreal과 Java도 배울 예정입니다.",
  avatar: "assets/images/profile.png",
  location: "Daegu · Gumi, Korea",
  links: {
    github: "https://github.com/joy070607",
    email: "jonggyunbag23@gmail.com",
    blog: "https://gamecodi.tistory.com/",
    linkedin: "",
    resume: "",
  },
  skills: [
    { group: "Languages", items: ["C#", "C++", "C", "Python", "TypeScript", "Java (학습 중)", "HTML / Markdown"] },
    { group: "Engines", items: ["Unity"] },
    { group: "Domains", items: ["Gameplay", "Mobile / Web Frontend"] },
    { group: "Frontend", items: ["React Native (Expo)", "React", "Next.js", "Kakao Map SDK"] },
    { group: "Tools", items: ["Visual Studio", "VS Code", "Cursor", "Git / GitHub", "GitLab", "GitHub Desktop", "Claude"] },
  ],
};

/* ---------------------------------------------------------
 *  프로젝트 목록
 *
 *  media 항목은 문자열 또는 객체로 넣을 수 있습니다.
 *    "https://youtu.be/XXXXXXXXXXX"            → YouTube 자동 인식
 *    "assets/videos/gameplay.mp4"              → 동영상 (.mp4/.webm)
 *    "assets/images/shot1.png"                 → 이미지 (.svg 다이어그램도 가능)
 *    { src: "...", caption: "설명" }           → 캡션 추가
 *
 *  category     : "game" → 🎮 Game Projects / "dev" → 🛠 Non-Game Projects (생략 시 "game")
 *  era          : "대학교" | "고등학교"  (시기 필터)
 *  type         : 하나 또는 배열 (예: ["Club", "Team"]) — "Team" | "Solo" | "Game Jam" | "Competition" | "Hackathon" | "Club" | "Study"
 *  event        : 출품·참가한 대회/행사 이름
 *  award        : 수상 내역 (카드에 🏆 배지)
 *  status       : "진행 중" 등 상태 배지
 *  thumbFit     : "contain" → 세로 화면(모바일 앱 등) 썸네일을 잘리지 않게 표시
 *  thumbnail    : 카드 썸네일 (없으면 첫 이미지 / YouTube 썸네일 / 기본 그래픽)
 *  previewVideo : 카드에 마우스를 올리면 재생되는 짧은 루프 영상(.mp4, 선택)
 *  links        : github / play / demo / video / store / docs / 기타 아무 키나 가능
 *  게임 외 프로젝트는 engine 대신 kind (Web / App / Tool / AI …) 를 적으세요.
 * --------------------------------------------------------- */

const PROJECTS = [
  /* ===================== 🎮 대학교 · 협업 ===================== */
  {
    id: "your-luck-dealer",
    category: "game",
    era: "대학교",
    title: "HighSchool: Your Luck Dealer",
    subtitle: "행운의 숫자에 맞춰 키링을 파는 2D 경영 시뮬레이션",
    featured: true,
    period: "2026.11 (1주)",
    type: ["Game Jam", "Team"],
    event: "Official Unity Game Jam (itch.io) 출품",
    teamSize: 5,
    role: "팀장 · 게임플레이 프로그래머",
    engine: "Unity 6",
    platform: ["PC"],
    genre: "Casual 2D Management Sim",
    tags: ["C#", "Gameplay", "Game Jam", "Team Lead"],
    thumbnail: "assets/images/yourluckdealer/shot-1.png",
    summary: "itch.io Official Unity Game Jam 출품작. 학교 친구들의 행운의 숫자에 맞는 키링을 만들어 파는 경영 게임.",
    description:
      "학교 친구들의 행운의 숫자(Lucky Number)에 맞게 키링을 만들어 파는 2D 경영 게임으로, " +
      "itch.io에서 개최한 Official Unity Game Jam 출품작입니다. " +
      "개발자 2명으로 시작해 팀장으로서 아트 2명, 기획 1명을 직접 구인하여 5인 팀으로 1주일 만에 완성했습니다.",
    contributions: [
      "팀 빌딩 및 일정 관리 — 아트 2명 · 기획 1명 구인, 5인 팀 리딩",
      "전체 게임 루프 설계 및 구현 (주문 → 키링 제작 → 제출 → 결산)",
      "자본(재화) 시스템 구현",
      "결산 시스템 구현",
      "설정(옵션) 메뉴 구현",
      "팀원 브랜치 통합 및 디버깅",
    ],
    media: [
      { src: "https://youtu.be/_2njHGDyPkg", caption: "플레이 영상" },
      { src: "assets/images/yourluckdealer/shot-1.png", caption: "손님 대화 — 오늘의 행운의 숫자 힌트" },
      { src: "assets/images/yourluckdealer/shot-4.png", caption: "주문 — 숫자 7과 관련된 키링 요청" },
      { src: "assets/images/yourluckdealer/shot-5.png", caption: "레시피 노트 (Shift) — 숫자별 행운 부품 조합" },
      { src: "assets/images/yourluckdealer/shot-3.png", caption: "키링 제작 — 무지개 참 + 은색 링" },
      { src: "assets/images/yourluckdealer/shot-2.png", caption: "키링 제작 — 네잎클로버 참 + 금색 고리" },
      { src: "assets/images/yourluckdealer/shot-6.png", caption: "대화 기록 노트 (Space)" },
    ],
    links: {
      github: "https://github.com/UGJ-YourLuckDealer",
      video: "https://youtu.be/_2njHGDyPkg",
      play: "https://joy070607.itch.io/high-school-your-luck-dealer",
    },
  },
  {
    id: "high-seoul",
    category: "game",
    era: "대학교",
    title: "High! Seoul!",
    subtitle: "서울의 랜드마크를 오르는 3D 점프맵 게임",
    featured: true,
    period: "2026.06 – 2026.07",
    type: ["Competition", "Team"],
    event: "제1회 서울 플레이업 AI 게임 챌린지 (NC AI) 출품 · 수료",
    teamSize: 3,
    role: "개발 전담 · 기획서 작성 (팀 KG)",
    engine: "Unity",
    platform: ["PC"],
    genre: "3D 점프맵 (항아리류)",
    tags: ["C#", "Gameplay", "3D", "NC AI VARCO"],
    thumbnail: "assets/images/highseoul/shot-06.jpg",
    summary: "NC AI가 주최한 제1회 서울 플레이업 AI 게임 챌린지에 3인 팀으로 출품한 3D 점프맵 게임. 개발 전체와 기획서 작성을 맡았습니다.",
    description:
      "서울의 높은 건물들을 점프맵 방식으로 올라가는 3D 항아리류 게임입니다. " +
      "고난이도보다는 올라가며 보이는 서울의 풍경과 장소 소개에 초점을 맞췄고, " +
      "NC AI의 생성형 AI 'VARCO'로 3D 모델을 제작해 활용했습니다.",
    contributions: [
      "게임 기획서 작성 — 컨셉, 핵심 기능, 스테이지(건물별) 구성",
      "게임 개발 전담 — 이동 · 점프 조작, 체크포인트, 스토리 보기 등 전체 기능 구현",
      "VARCO로 3D 모델 일부 생성, 모델 목록 정리 및 맵 배치",
      "출품용 시연 영상 · 콘텐츠 설명서 제출",
    ],
    media: [
      { src: "https://youtu.be/19ajewNvaTw", caption: "시연 영상 — 세 스테이지 플레이" },
      { src: "assets/images/highseoul/shot-06.jpg", caption: "도심 스테이지 — 장애물을 밟고 오르기" },
      { src: "assets/images/highseoul/shot-04.jpg", caption: "체크포인트 — [F]로 스토리 보기" },
      { src: "assets/images/highseoul/shot-08.jpg", caption: "성곽 스테이지" },
      { src: "assets/images/highseoul/shot-02.jpg", caption: "시작 지점" },
    ],
    links: {
      video: "https://youtu.be/19ajewNvaTw",
    },
  },
  {
    id: "white-out",
    category: "game",
    era: "대학교",
    title: "White Out",
    subtitle: "빙하기 도시에서 살아남는 쿼터뷰 하드코어 생존 게임",
    featured: true,
    status: "개발 중단",
    period: "2026.05 – 2026",
    type: ["Club", "Team"],
    event: "게임 개발 동아리 '데브널' · 경북 게임 페스티벌 출품",
    role: "게임플레이 프로그래머",
    engine: "Unity",
    platform: ["PC"],
    genre: "Quarter-view Survival / PvE",
    tags: ["C#", "System Design", "UML", "Unit Test"],
    thumbnail: "assets/images/whiteout/class-diagram.svg",
    summary: "동아리 데브널 팀 프로젝트. 경북 게임 페스티벌에 출품했고, 스킬트리 · 질병/부상 시스템 설계와 구현을 맡았습니다. 현재는 개발 중단.",
    description:
      "원인 모를 빙하기가 찾아온 도시에서 추위와 약탈자를 피해 살아남는 쿼터뷰 생존 게임입니다. " +
      "기획 → 설계 → 설계 리뷰 → 구현 → 구현 리뷰 → 검증 단계로 문서를 남기며 시스템을 개발했고, " +
      "팀원들이 Claude Code · Codex · Gemini CLI에서 같은 코딩 기준을 쓰도록 AI 작업 지침도 만들었습니다. 시연 영상은 팀 빌드 플레이이며, 제가 맡은 스킬트리와 질병 · 부상 시스템은 영상에 나오지 않습니다.",
    contributions: [
      "스킬트리 시스템 — 6개 계열 · 계열별 경험치 · 선행 스킬 규칙을 엔진 독립 Core(asmdef) + ScriptableObject 설정으로 분리 설계",
      "스킬트리 EditMode 단위 테스트 약 40개 작성",
      "질병 · 부상 시스템 설계 및 개발 — 유스케이스 · 클래스 · 시퀀스 · 상태 머신 다이어그램으로 설계한 뒤 구현",
      "팀 공용 AI 코딩 지침 템플릿(AI_Manual) 작성 — 기능 요청 · 버그 조사 · 코드 리뷰 프롬프트",
      "경북 게임 페스티벌 출품용 시연 시나리오 정리",
    ],
    media: [
      { src: "https://youtu.be/wsvAnBOB958", caption: "팀 빌드 시연 — 담당한 스킬트리 · 질병/부상 시스템은 영상에 나오지 않습니다" },
      { src: "assets/images/whiteout/class-diagram.svg", caption: "질병 · 부상 시스템 클래스 다이어그램" },
      { src: "assets/images/whiteout/state-machine.svg", caption: "상태이상 생명주기 상태 머신" },
      { src: "assets/images/whiteout/sequence-diagram.svg", caption: "지속 피해(DoT) 처리 시퀀스" },
      { src: "assets/images/whiteout/usecase-diagram.svg", caption: "질병 · 부상 유스케이스" },
    ],
    links: {
      video: "https://youtu.be/wsvAnBOB958",
    },
  },

  /* ===================== 🎮 대학교 · 개인 ===================== */
  {
    id: "zookeeper",
    category: "game",
    era: "대학교",
    title: "Zookeeper",
    subtitle: "동물을 찍어 모으고, 알을 키워 나만의 3D 동물원을 채우는 위치 기반 모바일 웹게임",
    featured: true,
    period: "2026.10 – 2026.12",
    type: "Solo",
    event: "고급파이썬프로그래밍 개인 프로젝트 (최종 발표 · 보고서 제출)",
    role: "1인 개발 — 기획 · 설계 · 서버 · 화면 · AI 연동",
    engine: "Python (NiceGUI)",
    platform: ["Mobile Web"],
    genre: "Location-based Collection · Raising",
    tags: ["Python", "AI", "Computer Vision", "System Design", "Unit Test", "SQLite"],
    thumbFit: "contain",
    thumbnail: "assets/images/zookeeper/ar-scan.jpg",
    summary: "동물원에서 동물을 찍으면 AI가 종을 판별해 도감에 등록하고, 받은 알을 걷기와 손동작 돌봄으로 부화시키는 게임. 29단계 개발 · pytest 582개.",
    description:
      "실제 동물원에서 동물을 찍어 도감에 등록하고, 받은 알을 걷기와 손동작 돌봄으로 부화 · 성장시켜 3D 동물원을 채우는 위치 기반 수집 · 육성 게임입니다. " +
      "핵심 루프는 촬영 → 도감 등록 → 알 획득 → 걷기 · 손동작 돌봄 → 부화 · 성장 → 동물원 자동 배치이며, 인식 15종과 3D 모델 15개를 갖췄습니다. " +
      "서버와 화면 모두 파이썬(NiceGUI + SQLite)으로 만들고, 카메라 AR · 지도 · 손 인식 같은 JS 부품은 파이썬 클래스로 감쌌습니다. " +
      "판정은 모두 서버에서 하고 브라우저는 좌표와 사진만 보내도록 설계했습니다.",
    contributions: [
      "동물 인식 — YOLO(동물 위치) + OpenCLIP(15종 판별), 스캔 안정화 후 AR 힌트 표시 (three.js)",
      "손동작 돌봄 — MediaPipe 손 좌표 21개로 쓰다듬기 · 밥주기 · 목욕 · 톡톡 부화 판정기 4개와 부정 동작 검사",
      "육성 규칙 — 슬롯 3칸, 걷기 100m당 게이지 +1, 돌봄별 쿨타임 · 하루 횟수 제한, 크기 0.4 → 1.0배 성장",
      "계층 설계 — web → services → domain / storage, 게임 규칙은 서버 · DB를 모르는 순수 파이썬 (Enum · frozen dataclass · Protocol · FakeClock)",
      "pytest 582개 · 29단계 개발 기록 문서화, 사진 검사(pHash) · pandas 통계 · 랭크전 · 커뮤니티 기능",
      "Blender 스크립트로 에셋 팩을 종별 glb 3D 모델로 변환",
    ],
    media: [
      { src: "https://youtu.be/e8ZTu7YQ9fs", caption: "시연 영상 (1분)" },
      { src: "assets/images/zookeeper/ar-scan.jpg", caption: "AR 스캔 — 동물을 인식하면 3D 모델이 등장" },
      { src: "assets/images/zookeeper/care-feed.jpg", caption: "손동작 돌봄 — 먹이를 집어 알 위에 놓기" },
      { src: "assets/images/zookeeper/care-wash.jpg", caption: "손동작 돌봄 — 손으로 알 목욕시키기" },
      { src: "assets/images/zookeeper/hatch-tap.jpg", caption: "검지로 알을 톡톡 쳐서 부화" },
      { src: "assets/images/zookeeper/hatched.jpg", caption: "부화 — 아기 흑고니 탄생" },
      { src: "assets/images/zookeeper/zoo.jpg", caption: "쿼터뷰 동물원 — 다 자란 동물 자동 배치" },
      { src: "assets/images/zookeeper/rank-battle.jpg", caption: "랭크전 — 키운 동물로 카드 대전" },
      { src: "assets/images/zookeeper/dex.jpg", caption: "도감 — 종 정보와 3D 모델" },
    ],
    links: {
      video: "https://youtu.be/e8ZTu7YQ9fs",
    },
  },

  /* ===================== 🎮 대학교 · 개인 독학 ===================== */
  {
    id: "sajibang-challenge",
    category: "game",
    era: "대학교",
    title: "사지방 챌린지",
    subtitle: "던전 속 던전 · 말세의 협객",
    period: "2026.07 – 2026.09",
    type: "Study",
    event: "현역 개발자 피드백 기반 챌린지",
    role: "1인 개발",
    engine: "Unity",
    platform: ["PC"],
    genre: "던전 RPG · 오픈월드",
    tags: ["C#", "Gameplay", "Self-study"],
    summary: "현역 개발자의 피드백을 바탕으로 진행한 챌린지. 던전형 · 오픈월드형 두 게임을 완성했고, 일부 에셋과 기능을 강의와 다르게 바꾸거나 추가했습니다.",
    description:
      "현역 개발자의 피드백을 기반으로 진행한 개발 챌린지 결과물입니다. " +
      "던전형 게임 '던전 속 던전'과 오픈월드형 게임 '말세의 협객' 두 편을 완성했으며, " +
      "강의 내용을 그대로 따르지 않고 일부 에셋과 기능을 다르게 구성하거나 추가했습니다.",
    contributions: [
      "던전형 '던전 속 던전' 완성 및 PC 빌드",
      "오픈월드형 '말세의 협객' 완성 및 PC 빌드",
      "강의와 다른 에셋 구성 및 기능 추가",
    ],
    media: [
      { src: "https://youtu.be/3aU2SFjkC74", caption: "던전 속 던전 — 전투 · 보스 · 보상" },
      { src: "https://youtu.be/xgjZOJqD1p0", caption: "말세의 협객 — 퀘스트 · 전투 · 보스" },
    ],
    links: {
      "던전 속 던전 영상": "https://youtu.be/3aU2SFjkC74",
      "말세의 협객 영상": "https://youtu.be/xgjZOJqD1p0",
    },
  },
  {
    id: "undead-survivor",
    category: "game",
    era: "대학교",
    title: "Undead Survivor",
    subtitle: "2D 탑다운 서바이벌 액션",
    period: "2026.03",
    type: "Study",
    role: "1인 개발",
    engine: "Unity",
    platform: ["PC", "Android"],
    genre: "2D Survival Action",
    tags: ["C#", "Gameplay", "Self-study", "Android"],
    summary: "몰려오는 적을 버티며 성장하는 2D 서바이벌 게임. PC와 Android(APK) 빌드까지 완성한 독학 프로젝트.",
    description: "강의를 기반으로 학습하며 완성한 2D 서바이벌 액션 게임으로, PC와 Android 두 플랫폼으로 빌드했습니다.",
    contributions: ["PC · Android(APK) 빌드 및 플랫폼별 조작 대응"],
    media: [],
    links: {},
  },
  {
    id: "zombie-survivor",
    category: "game",
    era: "대학교",
    title: "Retro Series: Zombie Survivor",
    subtitle: "레트로 시리즈 좀비 서바이벌",
    period: "2026",
    type: "Study",
    role: "1인 개발",
    engine: "Unity",
    platform: ["PC"],
    genre: "Survival Shooter",
    tags: ["C#", "Gameplay", "Self-study"],
    summary: "레트로 시리즈 독학 과정의 좀비 서바이벌 게임.",
    description: "",
    contributions: [],
    media: [],
    links: {},
  },

  /* ===================== 🎮 고등학교 · 협업 ===================== */
  {
    id: "brain-shift",
    category: "game",
    era: "고등학교",
    title: "Brain Shift (Cognitive Game)",
    subtitle: "인지 능력 향상 미니게임 모음",
    period: "2025.05 – 2025.06",
    type: "Team",
    event: "고교 공동교육과정 프로젝트",
    role: "주의력 · 공간 능력 파트 개발",
    engine: "Unity",
    platform: ["PC"],
    genre: "Cognitive / Puzzle",
    tags: ["C#", "Gameplay", "Research"],
    thumbnail: "assets/images/brainshift/stage-select.png",
    summary: "주의력 · 공간 능력 · 기억력 · 사고력을 훈련하는 인지 게임. 직접 실험해 1차 · 2차 기록을 비교했습니다.",
    description:
      "일반 게임과 인지 게임의 차이를 분석한 뒤, 인지 능력별로 미니게임을 나눠 개발했습니다. " +
      "완성 후 참가자 기록을 1차 · 2차로 나눠 비교하는 실험까지 진행했습니다.",
    contributions: [
      "주의력 게임 — 신호에 따라 타이밍을 맞추는 3단계 스테이지 (속도 증가 · 방해 음악)",
      "공간 능력 게임 — 도형의 공간적 특징을 이용한 퍼즐",
      "15개 스테이지 선택 화면 구성",
      "1차 · 2차 플레이 기록 비교 실험",
    ],
    media: [
      { src: "https://youtu.be/FUynV-LId6w", caption: "시연 영상 — 야바위 · 도형 맞추기 · 타이밍 맞추기" },
      { src: "assets/images/brainshift/stage-select.png", caption: "스테이지 선택 화면" },
      { src: "assets/images/brainshift/experiment-data.png", caption: "실험 기록 — 1차 · 2차 비교" },
    ],
    links: {
      video: "https://youtu.be/FUynV-LId6w",
    },
  },
  {
    id: "pitch-maker",
    category: "game",
    era: "고등학교",
    title: "Pitch Maker",
    subtitle: "동아리에서 만든 5레인 리듬 게임",
    period: "2025.05 – 2025.06",
    type: "Club",
    event: "고교 동아리 프로젝트",
    role: "노트 채보 · UI 리소스 · 개발",
    engine: "Unity 2022.3",
    platform: ["PC"],
    genre: "Rhythm",
    tags: ["C#", "Rhythm", "Pixel Art"],
    thumbnail: "assets/images/pitchmaker/shot-02.jpg",
    summary: "곡에 맞춰 노트를 직접 채보하고, 버튼 · 판정 UI를 픽셀 아트로 만든 리듬 게임. Easy · Normal 난이도 완성.",
    description: "동아리에서 진행한 리듬 게임 프로젝트로, 곡 타이밍에 맞춘 노트 데이터를 직접 찍고 판정 · 콤보 UI를 제작했습니다. 완성본이 남아 있지 않아 영상에는 노트가 내려오는 플레이 일부만 담았습니다.",
    contributions: [
      "곡 타이밍에 맞춘 노트 채보 — Easy · Normal 난이도",
      "판정(Perfect · Great · Good · Miss) · 콤보 · 결과 화면 UI 픽셀 아트 제작",
      "난이도 선택 · 플레이 · 뒤로 가기 버튼 등 메뉴 UI",
    ],
    media: [
      { src: "https://youtu.be/0HhvrWa1PlQ", caption: "플레이 일부 — 노트가 내려오는 화면 (완성본 아님)" },
      { src: "assets/images/pitchmaker/shot-02.jpg", caption: "Unity 에디터 — 5레인 노트 판정선" },
      { src: "assets/images/pitchmaker/shot-03.jpg", caption: "노트 타이밍 로그 확인" },
      { src: "assets/images/pitchmaker/logo.png", caption: "타이틀 로고 (픽셀 아트)" },
    ],
    links: {
      video: "https://youtu.be/0HhvrWa1PlQ",
    },
  },
  {
    id: "black-eyes",
    category: "game",
    era: "고등학교",
    title: "블랙 아이즈",
    subtitle: "SNS 해킹 사건을 쫓는 2D 스토리 어드벤처",
    period: "고등학교",
    type: "Team",
    event: "출품작",
    role: "스토리 구상 · 픽셀 아트 · 개발",
    engine: "Unity",
    platform: ["PC"],
    genre: "2D Story Adventure",
    tags: ["C#", "Story", "Pixel Art"],
    summary: "새로 생긴 SNS에 가입한 주인공이 해킹 사건에 휘말리는 2D 스토리 게임. 완성 후 출품했습니다.",
    description: "주인공 '지호'의 집 · 학교 · 경찰서 · 디지털 세계를 오가며 해커를 추적하는 스토리 어드벤처입니다.",
    contributions: [
      "스토리 구상도 · 연출 대본 작성",
      "맵(집 · 학교 · 경찰서 · 디지털 세계) · 캐릭터 · 상호작용 애니메이션 픽셀 아트 제작",
    ],
    media: [],
    links: {},
  },

  /* ===================== 🎮 고등학교 · 개인 독학 ===================== */
  {
    id: "hs-self-study",
    category: "game",
    era: "고등학교",
    title: "고등학교 독학 프로젝트 모음",
    subtitle: "Unity · C 언어로 만든 학습용 게임 12편",
    period: "고등학교",
    type: "Study",
    role: "1인 개발",
    engine: "Unity",
    platform: ["PC", "Android"],
    genre: "Various",
    tags: ["C#", "C", "Self-study"],
    summary: "게임 개발을 처음 배우며 완성한 학습용 게임들. 장르별 기본기(물리 · 충돌 · UI · 턴제 · 타일맵 · 파티클)를 익혔습니다.",
    description: "강의와 교재를 따라가며 만든 게임들로, 각 프로젝트마다 학습 내용을 따로 정리해 두었습니다.",
    contributions: [
      "턴제 2D 로그라이크 — 절차적 맵 · 턴 시스템",
      "유니탑 쯔꾸르 RPG · Topdown RPG(PC · Android)",
      "스노우 보더 — 서페이스 이펙터 · 파티클 · 시네머신 · 레벨 디자인",
      "딜리버리 드라이버 — 회전 · 이동값 기반 차량 조작",
      "레트로 시리즈 Dodge · Uni-Run, 상사 특공대",
      "C 언어 텍스트 RPG (고교 공동교육과정)",
      "A Day — 직접 기획한 스토리 게임 (기능 대부분 구현, 미완성)",
    ],
    media: [
      { src: "https://youtu.be/xKIUXDRWgj8", caption: "턴제 2D 로그라이크 · 유니탑 2D RPG 플레이" },
    ],
    links: {
      video: "https://youtu.be/xKIUXDRWgj8",
    },
  },

  /* ===================== 🛠 게임 외 프로젝트 ===================== */
  {
    id: "onna",
    category: "dev",
    kind: "Mobile App",
    era: "대학교",
    title: "온나 (Onna)",
    subtitle: "다가가야 열리는 대구 · 경북의 속정 — 위치 기반 사진 기록 앱",
    featured: true,
    award: "우수상",
    period: "2026.10 – 2026.11",
    type: "Hackathon",
    event: "멋쟁이사자처럼 단디톤",
    role: "프론트엔드 — 지도 기능 담당",
    engine: "React Native (Expo)",
    platform: ["iOS", "Android"],
    tags: ["React Native", "TypeScript", "Expo", "Kakao Map", "TMAP API"],
    thumbFit: "contain",
    thumbnail: "assets/images/onna/shot-05.jpg",
    summary: "멋사 단디톤 우수상. 다른 사람이 남긴 흐릿한 사진에 가까이 걸어가야 열리는 위치 기반 앱에서 지도 기능 전체를 맡았습니다.",
    description:
      "대구 · 경북의 '속정'(겉은 무뚝뚝해도 속으로 챙기는 마음)을 서비스 구조로 옮긴 앱입니다. " +
      "지도에 흐릿하게 떠 있는 사진에 가까이 다가가야 사진과 한 줄이 열리고, 내가 남긴 순간은 익명으로 다른 사람의 지도에 전해집니다. " +
      "카카오맵 JavaScript SDK를 WebView로 띄워 Expo Go에서 바로 확인할 수 있게 만들었고, 레포지토리에 81개 커밋을 남겼습니다.",
    contributions: [
      "지도 홈 · 묶음 기록 · 사진 열기 · 좋아요 · 해시태그 검색 · 경로 추천 API 연동",
      "AI 추천 산책 경로 연결 + TMAP 보행자 길안내 · 목적지 도착 시 사진 해금",
      "서버 거리 기준 열림 반경(25m) · 흐림 단계 판단, 겹치는 마커 펼치기 · 이름표 겹침 숨김",
      "지도 아래 시트 드래그 · 탐색 모드 전환 애니메이션 (react-native-reanimated)",
      "기록 남기기 상세 애니메이션 · 남기기 위치 확인용 작은 지도",
      "Figma 기준 지도 UI 정렬, 팀 README의 지도 영역 문서화",
    ],
    media: [
      { src: "https://youtu.be/IoK1qgigZF8", caption: "시연 영상 — 기록 남기기 · 경로 추천 · 사진 열기" },
      { src: "assets/images/onna/shot-05.jpg", caption: "AI 추천 경로 길안내 — 다음 자리까지 남은 시간" },
      { src: "assets/images/onna/shot-06.jpg", caption: "목적지 도착 — 흐릿했던 사진이 열림" },
      { src: "assets/images/onna/shot-03.jpg", caption: "기록 남기기 — 사진 + 한 줄" },
      { src: "assets/images/onna/shot-02.jpg", caption: "온보딩 — 산책 취향 설정" },
      { src: "assets/images/onna/map-ui-overview.png", caption: "지도 홈탭 화면 흐름 (Figma)" },
    ],
    links: {
      video: "https://youtu.be/IoK1qgigZF8",
      github: "https://github.com/yelimk/Onna_Front",
    },
  },
  {
    id: "herstory",
    category: "dev",
    kind: "Web App",
    era: "대학교",
    title: "HER-STORY",
    subtitle: "출국 전부터 귀국 후까지, 공항 여정 안내 웹앱",
    period: "2026.08",
    type: "Hackathon",
    event: "멋쟁이사자처럼 중앙 해커톤",
    role: "프론트엔드",
    platform: ["Web", "Android"],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zustand"],
    summary: "보딩패스 QR 스캔, 셀프 체크인, 공항 지도 등 공항 이용 흐름을 안내하는 Next.js 웹앱. Google Play 패키지(AAB)까지 빌드했습니다.",
    description:
      "출국 전 준비 → 공항 내 서비스 → 귀국 후로 이어지는 공항 여정을 안내하는 서비스입니다. " +
      "Next.js App Router와 TanStack Query · Zustand로 프론트엔드를 구성했습니다.",
    contributions: [
      "Next.js App Router 기반 화면 구현 (출국 전 · 공항 내 · 귀국 후 · 인증)",
      "보딩패스 QR 스캔(jsQR) 흐름",
      "Google Play 배포용 패키지(AAB) 빌드",
    ],
    media: [],
    links: {},
  },
  {
    id: "codyup",
    category: "dev",
    kind: "Web App",
    era: "대학교",
    title: "코디업 (CodyUp)",
    subtitle: "옷장 관리 · 예산 기반 구매 로드맵 · AI 코디 평가",
    period: "2026.08",
    type: "Hackathon",
    event: "멋쟁이사자처럼 교내 해커톤",
    role: "프론트엔드 (FE1 — 내 옷장)",
    platform: ["Web"],
    tags: ["React", "TypeScript", "Monorepo"],
    summary: "스타일링 매니지먼트 서비스. 모노레포에서 '내 옷장' 화면 전체(목록 · 등록 · 상세)를 맡았습니다.",
    description: "프론트 · 백엔드가 한 레포 안에 나뉜 모노레포 구조에서, 팀 규칙 문서를 기준으로 담당 영역을 구현했습니다.",
    contributions: [
      "내 옷장 목록 — 카테고리 탭 · 그리드 · 편집(삭제) · 등록 버튼",
      "옷 등록 · 수정 공용 폼 (사진 · 카테고리 · 색상 · 계절 · 메모)",
      "재사용 가능한 제네릭 탭 컴포넌트, 백엔드 연동 지점 스텁",
    ],
    media: [],
    links: {},
  },
  {
    id: "ideacheck-ai",
    category: "dev",
    kind: "AI Web",
    era: "대학교",
    title: "IdeaCheck AI",
    subtitle: "대회용 아이디어를 AI로 빠르게 검증하는 서비스",
    period: "2026.05",
    type: "Hackathon",
    event: "멋쟁이사자처럼 아이디어톤 (2팀)",
    teamSize: 6,
    role: "아이디어 기획 · 프론트엔드",
    platform: ["Web"],
    tags: ["Vibe Coding", "OpenAI API", "Frontend"],
    summary: "해커톤 · 공모전 아이디어를 입력하면 AI가 분석 리포트를 돌려주는 서비스의 MVP 프론트엔드를 바이브 코딩으로 제작했습니다.",
    description: "아이디어 입력 → AI 분석 → 결과 리포트 흐름의 MVP를, 로그인 · DB 같은 부가 기능은 빼고 핵심 흐름만 빠르게 구현했습니다.",
    contributions: [
      "팀 아이디어 기획 문서 작성",
      "MVP 범위 정의 및 프론트엔드 바이브 코딩 프롬프트 설계",
      "아이디어 입력 · 로딩 · 결과 카드 UI",
    ],
    media: [],
    links: {},
  },
];

/* ---------------------------------------------------------
 *  🏆 수상 · 대회 · 행사 타임라인 (최신순)
 *  kind: award | contest | festival | hackathon
 *  project: 연결할 프로젝트 id (카드로 바로 이동)
 * --------------------------------------------------------- */
const ACTIVITIES = [
  { date: "2026.11", kind: "award", title: "멋쟁이사자처럼 단디톤 우수상", org: "멋쟁이사자처럼", desc: "위치 기반 사진 기록 앱 '온나' — 지도 기능 프론트엔드 담당", project: "onna" },
  { date: "2026.11", kind: "contest", title: "Official Unity Game Jam 출품", org: "itch.io", desc: "5인 팀 팀장으로 1주일 만에 완성", project: "your-luck-dealer" },
  { date: "2026", kind: "festival", title: "경북 게임 페스티벌 출품", org: "동아리 데브널", desc: "쿼터뷰 생존 게임 White Out 시연 출품", project: "white-out" },
  { date: "2026.08", kind: "hackathon", title: "멋쟁이사자처럼 중앙 해커톤 참가", org: "멋쟁이사자처럼", desc: "공항 여정 안내 웹앱 HER-STORY", project: "herstory" },
  { date: "2026.08", kind: "hackathon", title: "멋쟁이사자처럼 교내 해커톤 참가", org: "멋쟁이사자처럼 금오공대", desc: "스타일링 매니지먼트 서비스 코디업", project: "codyup" },
  { date: "2026.07", kind: "contest", title: "제1회 서울 플레이업 AI 게임 챌린지 출품 · 수료", org: "NC AI", desc: "3인 팀 '팀 KG'로 3D 점프맵 게임 출품 — 개발 전담", project: "high-seoul" },
  { date: "2026.05", kind: "hackathon", title: "멋쟁이사자처럼 아이디어톤 참가", org: "멋쟁이사자처럼 금오공대", desc: "AI 아이디어 검증 서비스 IdeaCheck AI", project: "ideacheck-ai" },
];

/* ---------------------------------------------------------
 *  동아리 활동
 * --------------------------------------------------------- */
const CLUBS = [
  {
    name: "데브널",
    era: "대학교",
    period: "2026 –",
    field: "게임 개발 동아리",
    items: ["White Out 프로젝트 팀 — 게임플레이 프로그래머", "경북 게임 페스티벌 출품", "구미대 아트팀과 협업 준비"],
    projects: ["white-out"],
  },
  {
    name: "멋쟁이사자처럼 (금오공대)",
    era: "대학교",
    period: "2026 –",
    field: "IT 창업 · 개발 동아리 / 프론트엔드",
    items: ["프론트엔드 스터디 — Next.js · React Query · 상태관리", "아이디어톤 · 교내 해커톤 · 중앙 해커톤 · 단디톤 참가"],
    projects: ["onna"],
  },
  {
    name: "칩셋",
    era: "대학교",
    period: "2026",
    field: "GitHub 협업 스터디",
    items: ["브랜치 전략 · Fork / Pull Request 협업 실습"],
  },
  {
    name: "셈틀꾼",
    era: "대학교",
    period: "2026",
    field: "Java 스터디",
    items: ["Java 기초 문법 실습"],
  },
  {
    name: "코드메이커",
    era: "고등학교",
    period: "고등학교",
    field: "게임 개발 동아리",
    items: ["리듬 게임 Pitch Maker 제작", "Toys 게임 기획 · 캐릭터 · 맵 디자인"],
    projects: ["pitch-maker"],
  },
];

/* ---------------------------------------------------------
 *  📜 자격증 · 수료증
 *  kind: license (자격증) | completion (수료증)
 * --------------------------------------------------------- */
const CERTIFICATES = [
  {
    kind: "license",
    title: "정보기술자격 (ITQ)",
    detail: "한글파워포인트 A등급 · 아래한글 C등급",
    issuer: "한국생산성본부",
    date: "2026.05",
  },
  {
    kind: "completion",
    title: "제1회 서울 플레이업 AI 게임 챌린지 수료",
    detail: "게임 출품 완료",
    issuer: "(주)엔씨에이아이",
    date: "2026.10",
    project: "high-seoul",
  },
  {
    kind: "completion",
    title: "Notion(노션) 활용 Part.1 기본",
    detail: "인프런 온라인 강의 · 8시간 14분",
    issuer: "인프런",
    date: "2026.11",
    link: "https://www.inflearn.com/certificate/1267691-338738-14747472",
  },
];
