# 고은의 게임 기획 포트폴리오

[포트폴리오 열기](https://eunplayers.netlify.app/) · [B-07 연구시설](https://eunplayers.netlify.app/#project-b07) · [SPG 킹스데일](https://eunplayers.netlify.app/#project-spg) · [PEPE](https://eunplayers.netlify.app/#project-pepe)

두 프로젝트에서 플레이어가 예상과 다르게 움직인 상황을 다뤘습니다. B-07은 참가자를 관찰한 사례이고, SPG는 플레이어가 입구를 우회할 경우를 가정한 설계입니다. [날짜별 수정 기록](HISTORY.md)에서 사이트에 반영한 순서를 볼 수 있습니다.

## B-07 연구시설 · 동력 코어가 없는데도 E키를 누른 이유

받침대에 코어가 필요하다고 적어 두면 플레이어가 보급실을 찾아갈 줄 알았습니다. 그런데 테스트에 참여한 한 분은 E키를 계속 눌렀습니다. 눌러도 반응이 없으니 장치가 고장 난 줄 알았다고 했습니다.

그래서 키를 누른 뒤 나오는 안내를 바꿨습니다. 빈손으로 받침대를 조작하면 보급실 상층을 안내합니다. 코어를 들고 레버부터 당기면 바로 옆 받침대에 먼저 꽂으라고 알려 줍니다.

[시연 경로 · 3쪽](https://eunplayers.netlify.app/assets/docs/b07-level-design-portfolio.pdf?v=ff25944516#page=3) · [자동 완주 경로 · 11쪽](https://eunplayers.netlify.app/assets/docs/b07-level-design-portfolio.pdf?v=ff25944516#page=11) · [테스트에서 바꾼 세 가지 · 12쪽](https://eunplayers.netlify.app/assets/docs/b07-level-design-portfolio.pdf?v=ff25944516#page=12)

## SPG 킹스데일 · 교통섬이 첫 전투 장소가 된다면

주차장 정면으로 가면 대개 입구에서 적 두 마리를 만납니다. 왼쪽 끝으로 돌아 감지 범위를 피하면 교통섬까지 싸우지 않고 갈 수 있습니다. 그곳의 적 세 마리가 한꺼번에 달려들면 처음 온 플레이어는 물어뜯기를 피하는 법을 익히기 어렵습니다.

어느 길로 와도 첫 처치 전에는 한 마리만 다가와 물어뜯기를 쓰도록 정했습니다. 2024년 팀 작업 때 주차장을 Unity로 만들었고, 2026년에 개인 작업으로 조우 순서와 전투 규칙을 설계했습니다. WebGL에서는 주차장을 걸으며 길과 시야를 확인할 수 있습니다. 전투는 기획서와 계산표로 검토한 단계입니다.

[첫 교전과 우회 경로 · 5쪽](https://eunplayers.netlify.app/assets/docs/spg-kingsdale-monster.pdf?v=24d34007db#page=5) · [주차장 걸어 보기](https://eun-spg-level.netlify.app/) · [전투 계산표](https://eunplayers.netlify.app/#project-spg)

## PEPE · 네 명이 함께 만든 숲속 미로

졸업 작품에서 제가 맡은 일은 캐릭터 스케치와 일부 제작, 퍼즐과 스테이지 설계, 오브젝트 배치였습니다. 2스테이지 미로는 팀 회의에서 캐릭터 크기에 맞춰 줄이기로 했습니다. 제가 엔진에서 맵을 200×240에서 50×60으로 줄인 뒤 화면을 캡처해 디스코드에 올리고, 팀원들이 각자 불러올 수 있게 맵 파일도 공유했습니다.

| 보고서 2쪽 순서 | 맡은 일 |
| --- | --- |
| 첫 번째 팀원 | 일정 관리, 캐릭터 이동과 모션 구현, 시네마틱 제작, 화면 전환 설정 |
| 두 번째 팀원 | 캐릭터와 셰이더 제작, 스테이지 제작 보조 |
| 세 번째 팀원 | 캐릭터 스케치, 이동 구현, 퍼즐 제작 |
| **네 번째 · 고은** | **캐릭터 스케치와 제작, 퍼즐·스테이지·오브젝트 레벨 디자인** |

[역할 분담표 · PDF 2쪽](https://eunplayers.netlify.app/assets/docs/pepe-final-report-public-v2.pdf?v=3#page=2) · [45차 회의록과 수정 전후 화면 · PDF 99~100쪽](https://eunplayers.netlify.app/assets/docs/pepe-final-report-public-v2.pdf?v=3#page=99)

## 사이트 코드

[첫 화면과 프로젝트 목록](index.html) · [PC와 모바일 스타일](style.css) · [메뉴와 영상 재생](main.js)

공개용 코드에는 이메일과 전화번호 대신 포트폴리오 연락처로 가는 링크를 넣고 방문 통계 스크립트를 뺐습니다. `index.html`을 열면 이미지와 영상, 문서는 운영 사이트에서 불러옵니다. 세 파일을 같은 폴더에 두고 인터넷에 연결한 상태에서 볼 수 있습니다.
