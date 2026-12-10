# Game Programmer Portfolio

게임 프로젝트(플레이 영상 · 스크린샷 · GitHub 링크)를 모아 보여주는 정적 포트폴리오 사이트입니다.
빌드 도구 없이 HTML/CSS/JS만으로 동작하며, GitHub Pages에 그대로 올릴 수 있습니다.

## 폴더 구조

```
index.html          페이지 뼈대
css/style.css       스타일 (다크/라이트 테마)
js/data.js          ★ 프로필 + 프로젝트 데이터 — 내용 수정은 여기서만
js/main.js          렌더링 / 필터 / 상세 모달 / 갤러리
assets/images/      스크린샷, 썸네일, 프로필 사진
assets/videos/      플레이 영상(mp4/webm), 카드 호버용 짧은 루프 영상
serve.js            로컬 미리보기 서버
```

## 로컬에서 보기

```
node serve.js
```
→ http://localhost:5173

> `index.html`을 더블클릭(file://)해도 열리지만, **YouTube 임베드는 file://에서 재생되지 않습니다.** 서버로 여세요.

## 프로젝트 추가하기

`js/data.js`의 `PROJECTS` 배열에 항목을 하나 추가합니다.

```js
{
  id: "my-game",                       // URL에 쓰임: /#project/my-game
  title: "My Game",
  subtitle: "한 줄 소개",
  featured: true,                      // 대표작 배지 + 상단 정렬
  period: "2026.01 – 2026.06",
  type: "Team",                        // Team | Solo | Game Jam | Company …
  teamSize: 5,
  role: "Gameplay Programmer",
  engine: "Unreal Engine 5",           // ENGINE 필터에 자동 반영
  platform: ["PC"],
  genre: "Action",
  tags: ["C++", "GAS", "Networking"],  // TECH 필터에 자동 반영
  thumbnail: "assets/images/my-game-thumb.jpg",
  previewVideo: "assets/videos/my-game-loop.mp4", // 선택: 카드 호버 시 재생
  summary: "카드에 보이는 요약",
  description: "상세 설명",
  contributions: ["내가 구현한 것 1", "내가 구현한 것 2"],
  media: [
    "https://youtu.be/XXXXXXXXXXX",                 // YouTube (youtu.be / watch?v= / shorts 모두 인식)
    "assets/videos/boss-fight.mp4",                  // 로컬 영상
    { src: "assets/images/shot1.png", caption: "캡션" },
  ],
  links: {
    github: "https://github.com/…",
    play: "https://….itch.io/…",
    store: "https://store.steampowered.com/app/…",
    video: "https://youtu.be/…",
    docs: "https://…",                               // 기술 문서 / 블로그 포스트
  },
}
```

### 게임 / 게임 외 구분

사이트는 두 섹션으로 나뉩니다.

| | 🎮 Game Projects | 🛠 Non-Game Projects |
|---|---|---|
| `category` | `"game"` (생략 시 기본값) | `"dev"` |
| 카드 라벨 · 필터 | `engine` (ENGINE 필터) | `kind` — Web / App / Tool / AI … (KIND 필터) |
| 색상 | 그린 | 블루 |

게임 외 프로젝트는 `engine` 대신 `kind`를 적습니다. 예시는 `js/data.js` 상단 주석에 있습니다.
게임 외 프로젝트가 하나도 없으면 해당 섹션과 메뉴는 자동으로 숨겨집니다.

- 썸네일이 없으면 → 첫 이미지 → YouTube 썸네일 → 자동 생성 그래픽 순으로 대체됩니다.
- 영상 용량 팁: GitHub는 파일당 100MB 제한이 있으니 긴 플레이 영상은 YouTube에 올리고,
  `previewVideo`용 루프 영상만 5~10초 / 720p / 수 MB 정도로 짧게 만들어 두는 걸 추천합니다.

## GitHub Pages 배포

1. GitHub에 저장소 생성 (예: `your-id.github.io` 로 만들면 루트 주소로 배포)
2. 이 폴더 내용을 push
3. 저장소 Settings → Pages → Branch: `main` / `(root)` 선택
