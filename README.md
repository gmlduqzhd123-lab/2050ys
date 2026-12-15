# 2050 뒤틀린 여수

[GitHub Pages에서 플레이](https://gmlduqzhd123-lab.github.io/2050ys/)

2050년 여수 구항에서 펼쳐지는 1인용 3D 생존 게임입니다. 사진을 보고 달라진 장소를 조사해 세 사람을 찾으세요. 두 명 이상과 하멜등대에서 20시 50분까지 탑승을 끝내야 합니다.

## 처음 시작하기

1. WebGL 2가 켜진 브라우저에서 새 게임을 누릅니다. 모바일은 가로 화면을 권장합니다.
2. 거북선 쪽으로 걸어가 등불 앞에서 Q로 사진을 펼치고 E로 조사합니다. 광장에서 출발을 확정하기 전에는 시간이 흐르지 않습니다.
3. M으로 지도를 열어 목적지를 선택합니다. F로 다음 길을 바라보고 이동합니다. 길이 굽으면 방향을 다시 맞추세요. 지도와 사진을 보는 동안에도 시간이 흐릅니다.
4. 진남관의 해진, 종포해양공원의 은호, 하멜전시관의 소라가 기다립니다. 사진을 열고 사물을 조사한 뒤 현장에서 합류하세요.
5. 조용히 합류하면 24초가 걸립니다. 방송을 사용하면 8초 뒤 합류하고 45초 뒤 다른 구역에서 메아리가 20초 동안 울립니다. 고소동에서 나비 벽화를 조사하면 샛길 하나를 열 수 있습니다.
6. 종포와 등대 사이의 잔교는 20시 44분부터 20시 48분 직전까지 진입 가능합니다. 닫히면 전시관을 경유하세요. 등대 승선대에서 탑승에 8초가 걸립니다.

|기능|PC|터치|
|---|---|---|
|이동과 달리기|WASD와 Shift|왼쪽 이동 원을 밀고 가장자리까지 당기기|
|시점|드래그 또는 방향키|빈 화면을 드래그|
|안내 방향으로 돌기|F|방향|
|사진 대조|Q, 확대와 축소는 + / − 또는 휠|사진과 확대 버튼|
|조사와 탑승|E|조사 또는 상황별 버튼|
|자세와 조명|C와 L|자세와 조명|
|지도와 정지|M과 P 또는 Esc|지도와 Ⅱ|

저장은 현재 브라우저의 로컬 저장소를 사용합니다. 기기와 브라우저 간에 자동 동기화되지 않습니다. 저장이 제한되면 현재 판만 진행됩니다. 한국어 음성은 기기에 지원 음성이 있을 때 설정에서 선택할 수 있습니다. 음향과 대사 자막은 별도로 동작합니다. 성능이 낮으면 환경 설정의 화질을 절약으로 바꾼 후 새로고침하세요.

## 개발

저장소 루트의 정적 파일을 그대로 서비스합니다. Node.js 20 이상에서 아래 명령으로 재빌드 및 테스트할 수 있습니다.

~~~sh
npm ci
npm test
npm run build
node build.cjs --offline
~~~

마지막 명령은 자원을 내장한 offline.html을 만듭니다. 일반 index.html은 HTTP 서버에서 열어야 합니다. 배포 전 game.js도 함께 커밋하세요. GitHub Pages는 main 브랜치의 루트에서 제공합니다.

- src/rules.js는 이동과 충돌, 안내 경로, 좀비 AI, 방송, 판정을 처리합니다.
- src/game.js와 src/panels.js는 30 Hz 시뮬레이션, 입력, 저장과 화면 흐름을 담당합니다.
- src/art.js, world.js, actors.js, view.js는 Three.js 장면과 인물, 카메라, 재질을 구성합니다.
- src/sound.js는 브라우저에서 소리를 합성합니다.
- src/credits.json에는 사진별 링크와 사용한 질감 이름이 있습니다.

## 출처

- [여수시 여수관광문화](https://www.yeosu.go.kr/tour/operation_guide/photo_download)의 [공공누리 제1유형](https://www.kogl.or.kr/info/licenseType1.do) 사진 6장을 축소하고 WebP로 변환했습니다. 제목 화면의 ‘기록과 출처’에서 각 게시물로 이동할 수 있습니다.
- [Poly Haven](https://polyhaven.com/license)의 CC0 하늘과 표면 질감을 최적화해 사용했습니다.
- [MakeHuman 코어 데이터](https://static.makehumancommunity.org/about/license.html)의 [기본 인체 중 머리 부분](https://github.com/makehumancommunity/makehuman/tree/master/makehuman/data/3dobjs), [MPFB 변형 데이터](https://github.com/makehumancommunity/mpfb2/tree/master/src/mpfb/data/targets/macrodetails), [OnlyTheGhosts의 얼굴 질감](https://static.makehumancommunity.org/assets/assetpacks/skins01.html)을 가공했습니다. 모두 CC0입니다.
- Three.js의 MIT 라이선스와 Black Han Sans 부분 글꼴의 SIL OFL 사본은 assets에 있습니다.

게임 안의 2050년 도시, 인물, 지리, 물때와 배편은 창작한 설정입니다. 실제 길 안내와 관계없습니다.
