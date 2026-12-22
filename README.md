# Portfolio site

김수영의 공개 포트폴리오 정적 웹사이트입니다. 별도 빌드 도구나 비밀 환경변수 없이 `index.html`, `styles.css`, `script.js`, `data/`, `assets/`, `experience/`, `projects/`만으로 동작합니다.

## 다른 PC에서 바로 시작하기

사전 조건은 Python 3.x 하나입니다. Node.js, npm, React 설치는 필요하지 않습니다.

```bash
git clone https://github.com/tndud2505-ops/Career-Profile.git
cd Career-Profile
python -m http.server 5180 --bind 127.0.0.1
```

브라우저에서 <http://127.0.0.1:5180>을 엽니다.

Windows에서는 `run_local_preview.bat`를 더블클릭해도 됩니다. macOS/Linux에서는 `./run_local_preview.sh`를 실행하세요.

새 PC용 파일 구조와 설정값은 [PROJECT_SETTINGS.md](PROJECT_SETTINGS.md)에 정리했습니다.

## GitHub Pages

`main` 브랜치에 push하면 `.github/workflows/deploy-pages.yml`이 정적 파일을 GitHub Pages로 배포합니다.

- 공개 사이트: <https://tndud2505-ops.github.io/Career-Profile/>
- 저장소: <https://github.com/tndud2505-ops/Career-Profile>
- Pages 설정: Repository Settings → Pages → Source를 `GitHub Actions`로 선택

## 개인 프로젝트

### 서비스 중

- [트레인갤러리 (Train Gallery)](https://tndud2505-ops.github.io/Career-Profile/projects/train-gallery.html) — **서비스 중 · Android · Google Play 출시**. 운동 영상을 날짜별 달력에 기록하고 태그·즐겨찾기로 모아, 구간·자막·스티커를 편집해 선택한 영상으로 브이로그를 만드는 모바일 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=com.trainingapp.traingallery)
- [USED PICK](https://tndud2505-ops.github.io/Career-Profile/projects/used-market-agent.html) — **서비스 중 · 웹 · Android 출시**. 여러 중고 플랫폼의 PC 부품 매물을 통합 검색하고 모델별 시세·가격 추이·부품 조합 비용을 비교하는 웹·Android 서비스. [공개 링크 ↗](https://www.used-pick.com/) · [Google Play ↗](https://play.google.com/store/apps/details?id=com.usedpick.app)
- [우리여정](https://tndud2505-ops.github.io/Career-Profile/projects/dulharu.html) — **서비스 중 · Android · Google Play 출시**. 가족과 사진·글·장소를 함께 기록하고 달력과 추억 지도에서 다시 찾아보는 Google Play 출시 Android 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=app.dulharu.couple)
- [MORI CAM](https://tndud2505-ops.github.io/Career-Profile/projects/mori-cam.html) — **서비스 중 · Android · Google Play 정식 출시**. 사진 촬영에 컬러·필름 효과를 적용하고 네컷 사진을 저장·공유하는 Android 카메라 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=com.moricam.app&hl=ko&gl=KR) · [앱 소개 ↗](https://mori-cam.tndud2503.chatgpt.site/)
- [미러루](https://tndud2505-ops.github.io/Career-Profile/projects/mirror-focus.html) — **서비스 중 · Android · Google Play 출시**. 미러루(Mirroru, 기존 화장거울)는 카메라로 눈·눈썹·코·입술을 확대하고 양쪽 눈이나 눈썹을 한 화면에서 비교하는 Android 거울 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=kr.suyong.mirrorfocus&hl=ko&gl=KR)
- [월급도둑](https://tndud2505-ops.github.io/Career-Profile/projects/salary-clock.html) — **서비스 중 · Android · Google Play 출시**. 실시간으로 급여를 확인하고 출퇴근과 근무 시간을 달력에 기록하는 Android 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=com.allrightsoft.clockinout)
- [클로 갤러리](https://tndud2505-ops.github.io/Career-Profile/projects/doll-toss.html) — **서비스 중 · 웹 게임 · itch.io 공개**. 3D 집게로 인형을 뽑고 모은 인형으로 진열장을 꾸미는 웹 게임. [itch.io에서 플레이 ↗](https://tndud2505-ops.itch.io/claw-gallery)
- [여백 메모](https://tndud2505-ops.github.io/Career-Profile/projects/yeobaek-memo.html) — **서비스 중 · Android · Google Play 출시**. 글·사진·손글씨와 스티커를 한 장에 모으고 기기에 저장하는 Android 디지털 공책·메모 앱. [공개 링크 ↗](https://play.google.com/store/apps/details?id=app.memo.v2) · [앱 소개 ↗](https://allrightsoftware.com/yeobaek-memo/)

### 서비스 중지

- [Jira Obsidian](https://tndud2505-ops.github.io/Career-Profile/projects/jira-mini.html) — **서비스 중지 · Jira 앱**. Jira Cloud 이슈의 계층과 연결 관계를 시각화하고, 선행·연관·검증 관계를 직접 추가하는 앱. [과거 사이트 ↗](https://marketplace.atlassian.com/apps/1923219004) · [과거 사이트 ↗](https://allrightsoftware.com/jira-obsidian/docs.html)
- [COTEEPET](https://tndud2505-ops.github.io/Career-Profile/projects/coteepet.html) — **서비스 중지 · 웹 카탈로그**. Codex Pet 캐릭터를 검색하고 9가지 동작 미리보기·패키지 업로드·무료 다운로드를 제공하는 웹 카탈로그.
- [EMOTOWN](https://tndud2505-ops.github.io/Career-Profile/projects/emotown.html) — **서비스 중지 · 웹 갤러리**. 디자인 작업용 이모티콘 세트를 검색·분류하고 무료 다운로드와 제작자 이미지·ZIP 업로드를 제공하는 웹 갤러리.
- [K Stock](https://tndud2505-ops.github.io/Career-Profile/projects/k-stock.html) — **서비스 중지 · 웹 서비스**. 국내 주식의 캔들·거래량·이동평균선과 비교 지표를 함께 보는 상세 차트 중심의 시장 탐색 서비스.

### 서비스 예정

- [Virtual MCU Training Environment](https://tndud2505-ops.github.io/Career-Profile/projects/virtual-mcu.html) — **서비스 예정 · 웹 실습 도구**. C 펌웨어·DC 모터 회로·센서 입력을 연결하고, 레지스터와 학습 문서로 제어 흐름을 익히는 브라우저 실습 서비스. [검토용 화면 ↗](https://virtual-mcu-training-env.pages.dev/) · [검토용 사용 안내 ↗](https://virtual-mcu-training-env.pages.dev/docs/unified-dc-motor-trainer-guide.html)
- [대화 분석](https://tndud2505-ops.github.io/Career-Profile/projects/saigyeol-chat-analysis.html) — **서비스 예정 · 개발 중 · 앱**. 카카오톡 TXT에서 참여자별 통계·표현 신호·대화 연결과 원문 근거를 보여주는 개발 중인 앱.

이 저장소에는 개인 비밀번호, API 키, 계좌 정보, `.env` 파일을 넣지 않습니다. 공개 데이터는 `data/career-public.json`에서 관리합니다.

## Local preview

```powershell
python -m http.server 5180 --bind 127.0.0.1
```

서버를 종료하려면 실행 중인 터미널에서 `Ctrl+C`를 누릅니다.

## Structure

- index.html: 소개, 실무 경력, 대외활동, 개인 프로젝트. 소개 안에 GitHub·이메일 연락처를 둡니다.
- styles.css: light editorial design tokens, responsive layout, accessibility states, divider-led record lists
- script.js: 모바일 메뉴, 현재 구역 표시, 키보드 프로젝트 분류, 화면 맞춤·원본 확대 보기
- data/career-public.json: 사이트에 노출하는 공개 프로필·경력·프로젝트 데이터
- experience/: 회사별 실무 경험 상세 페이지와 공개용 시스템 개념도
- projects/: 트레인갤러리 (Train Gallery), USED PICK, 우리여정, MORI CAM, 미러루, 월급도둑, 클로 갤러리, 여백 메모, Jira Obsidian, COTEEPET, EMOTOWN, K Stock, Virtual MCU Training Environment, 대화 분석의 개인 프로젝트 14개 소개와 기존 회사 업무 상세 자료
- 개인 프로젝트 상세 페이지는 `서비스 소개` → `주요 기능` → `실제 화면` 순서로 구성하며, 개발·배포 단계를 구분합니다.
- assets/: 실제 프로젝트 화면 캡처
- 404.html: 잘못된 주소에서 소개·실무 경력·개인 프로젝트로 돌아가는 안내 페이지

## 콘텐츠 수정

`index.html`은 JavaScript 없이도 경력·프로젝트를 모두 보여줍니다.
`data/career-public.json`을 수정했다면 같은 항목의 HTML도 함께 갱신해야 합니다.
원래 커리어 관리 작업공간에서는 `career_system/scripts/sync_public_homepage.py`로
공개 데이터와 정적 HTML을 함께 생성하고 `--check`로 일치 여부를 확인합니다.
