(function () {
  "use strict";

  var latest = "v0.5.0";
  var assetVersion = "20261229-2";
  var menus = {
    "v0.5.0": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "배치·스테이지 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "오브젝트와 바닥 장식"]]],
      ["1.5층", [["floor-15", "1.5층 구조·시야·규칙"]]],
      ["탐색", [["movement", "이동과 따라가는 화면"]]],
      ["매복과 추적", [["pathing", "몬스터 추적"], ["raid", "양방향 기습"], ["ambush", "걸음 매복"]]],
      ["전투", [["battle", "전투와 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스·흔적·잠긴 문"], ["poison", "독과 상태 이상"]]],
      ["아이템", [["chest", "상자"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망·장비·재시작"], ["clear", "클리어"], ["difficulty", "난이도"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.4.0": [
      ["개요·조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "배치·스테이지 지도"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "오브젝트와 바닥 장식"]]],
      ["탐색", [["movement", "이동"]]],
      ["매복과 추적", [["pathing", "몬스터 추적"], ["raid", "양방향 기습"], ["ambush", "걸음 매복"]]],
      ["전투", [["battle", "전투와 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스·흔적·잠긴 문"], ["poison", "독과 상태 이상"]]],
      ["아이템", [["chest", "상자"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망·장비·재시작"], ["clear", "클리어"], ["difficulty", "난이도"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.3.0": [
      ["개요", [["overview", "개요"]]],
      ["탐색", [["exploration", "탐색"], ["encounters", "조우"]]],
      ["전투", [["battle", "전투"], ["monsters", "몬스터"], ["bosses", "보스"]]],
      ["아이템", [["items", "아이템"]]],
      ["진행", [["death", "사망"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.2.4": [
      ["탐색", [["move", "이동"], ["ambush", "매복"]]],
      ["아이템", [["glint", "반짝임"], ["chest", "상자"], ["drop", "드롭"], ["bag", "가방"], ["gear", "장비"]]],
      ["진행", [["fallen", "쓰러진 자리"], ["battle", "전투"]]],
      ["업데이트", [["changes", "업데이트"]]]
    ]
  };

  var archiveFiles = {
    "v0.4.0": "historical-v0.4.0.html",
    "v0.3.0": "historical-v0.3.0.html",
    "v0.2.4": "historical-v0.2.4.html"
  };

  var summaries = {
    "v0.2.3": "v0.2.3에서는 전투 승리 후 회복량을 12에서 11로 낮췄습니다.",
    "v0.2.2": "v0.2.2에서는 4×4 가방과 바닥 반짝임·상자 줍기, 드롭 가방 입장과 사망 장비를 추가했습니다.",
    "v0.2.1": "v0.2.1에서는 고블린 6종의 행동과 예고, 독, 완전 방어와 강공격을 추가했습니다.",
    "v0.2.0": "v0.2.0에서는 고블린 6종의 그림과 움직임, 고블린 소굴을 추가했습니다.",
    "v0.1.0": "v0.1.0은 2.5D 탐색과 1인칭 전투를 갖춘 첫 버전입니다."
  };

  var topbar = document.querySelector(".topbar");
  var select = document.getElementById("version-select");
  var menu = document.getElementById("category-menu");
  var latestPanel = document.getElementById("latest-panel");
  var alternate = document.getElementById("alternate-panel");
  var banner = document.getElementById("old-banner");
  var latestButton = document.getElementById("latest-button");
  var archiveCache = {};

  var sceneCaptures = {
    overview: [
      ["stage-start-1", "시작 맵의 HUD와 4×3 스테이지 지도(시작 왼쪽 아래, 최종보스 오른쪽 위)"],
      ["map-01", "17×11칸 시작 맵을 전사 중심으로 비추는 실제 화면"]
    ],
    map: [
      ["stage-start-1", "시드 1: 맵 8개, 중간보스 (1,0), 위와 오른쪽 출구"],
      ["stage-start-2", "시드 2: 맵 9개, 중간보스 (2,2), 오른쪽 출구"],
      ["stage-start-3", "시드 3: 맵 7개, 중간보스 (3,1), 위쪽 출구"],
      ["stage-explored-1", "시드 1: 같은 스테이지를 둘러본 뒤의 지도"],
      ["stage-explored-2", "시드 2: 같은 스테이지를 둘러본 뒤의 지도"],
      ["stage-explored-3", "시드 3: 둘러본 뒤 최종보스 맵에 입장(바로 앞 중간보스 맵의 문 열림 알림 포함)"],
      ["stage-final-boss", "시드 1: 오른쪽 위 (3,0) 최종보스 맵 입장"],
      ["stage-blocked-1", "지도에 막힌 길(무너진 돌)이 붉은 끊긴 길로 표시됨"],
      ["stage-blocked-2", "지도에 막힌 길 두 곳(모두 철문)이 끊긴 길로 표시됨"]
    ],
    blocked: [
      ["blocked-rubble-up", "위쪽 길이 무너진 돌로 막힘"],
      ["blocked-rubble-down", "아래쪽 길이 무너진 돌로 막힘(알림 창이 전사와 돌 일부를 가림)"],
      ["blocked-rubble-left", "왼쪽 길이 무너진 돌로 막힘"],
      ["blocked-rubble-right", "오른쪽 길이 무너진 돌로 막힘"],
      ["blocked-gate-up", "위쪽 길이 쇠사슬로 감긴 녹슨 철문으로 막힘"],
      ["blocked-gate-down", "아래쪽 길이 쇠사슬 철문으로 막힘(알림 창이 전사와 철문 일부를 가림)"],
      ["blocked-gate-left", "왼쪽 길이 쇠사슬 철문으로 막힘"],
      ["blocked-gate-right", "오른쪽 길이 쇠사슬 철문으로 막힘(왼쪽 사진과 맞닿은 같은 철문)"],
      ["stage-blocked-1", "다녀온 맵의 막힌 길(무너진 돌)이 지도에 끊긴 길로 표시됨"],
      ["stage-blocked-2", "다녀온 맵의 막힌 길 두 곳(철문)이 지도에 끊긴 길로 표시됨"]
    ],
    rooms: [
      ["map-01", "1 · 시작 맵: 보급품과 부서진 기둥"],
      ["map-02", "2 · 중간보스 맵(고블린 라이더): 말뚝 싸움터, 문 잠김"],
      ["map-03", "3 · 최종보스 맵: 기둥 홀"],
      ["map-04", "4 · 기둥 두 줄과 부러진 밑동"],
      ["map-05", "5 · 흩어진 바위"],
      ["map-06", "6 · 철창 울타리 두 줄, 위쪽 출구 왼편에 1.5층"],
      ["map-07", "7 · 앞쪽 양 구석 감방(위아래 길은 무너진 돌로 막힘)"],
      ["map-08", "8 · 가운데를 두른 무너진 벽"],
      ["map-09", "9 · 벽 조각 사이의 넓은 길"],
      ["map-10", "10 · 한쪽 구석이 무너진 맵, 오른쪽 위에 1.5층"],
      ["map-11", "11 · 비스듬한 말뚝 줄"],
      ["map-12", "12 · 뒤쪽에 쌓인 훔친 물건"],
      ["map-13", "13 · 가운데를 도는 벽 네 개"],
      ["map-14", "14 · 석순 밭, 왼쪽 아래에 1.5층"],
      ["map-15", "15 · 뒤쪽과 앞쪽의 감방 두 곳"],
      ["map-16", "16 · 말뚝 방책 두 줄"],
      ["map-17", "17 · 쓰러진 기둥"],
      ["map-18", "18 · 오두막 두 채의 야영지, 오른쪽 아래에 1.5층"],
      ["map-19", "19 · 오른쪽 출구 앞의 초승달 바위"],
      ["map-20", "20 · 위아래 출구 뒤의 벽 길"]
    ],
    objects: [
      ["map-04", "기둥 두 줄과 부러진 밑동"],
      ["map-05", "중앙 둘레의 흩어진 바위"],
      ["map-07", "앞쪽 양 구석의 철창 감방"],
      ["map-11", "사선으로 놓인 말뚝 줄"],
      ["map-17", "부서진 기둥과 쓰러진 기둥"],
      ["map-18", "오두막 두 채와 화덕이 있는 야영지"]
    ],
    floor15: [
      ["upper-06-1-floor", "맵 6 · 1층에서 본 1.5층: 윤곽만 보이고 위의 내용은 가려짐(아래쪽 계단)"],
      ["upper-06-2-stair1", "맵 6 · 계단 첫 칸: 가까운 곳부터 보이기 시작"],
      ["upper-06-3-stair2", "맵 6 · 계단 둘째 칸"],
      ["upper-06-4-stair3", "맵 6 · 계단 셋째 칸"],
      ["upper-06-5-top", "맵 6 · 1.5층 도착: 위의 몬스터와 상자가 모두 보임"],
      ["upper-06-6-below", "맵 6 · 발판 아래를 지남: 위쪽이 흐려져 전사가 보임"],
      ["upper-10-1-floor", "맵 10 · 1층에서 본 1.5층: 윤곽만 보임(왼쪽 계단)"],
      ["upper-10-2-stair1", "맵 10 · 계단 첫 칸"],
      ["upper-10-3-stair2", "맵 10 · 계단 둘째 칸"],
      ["upper-10-4-stair3", "맵 10 · 계단 셋째 칸"],
      ["upper-10-5-top", "맵 10 · 1.5층 도착: 몬스터와 상자가 모두 보임"],
      ["upper-10-6-below", "맵 10 · 발판 아래를 지남: 위쪽이 흐려져 전사가 보임"],
      ["upper-14-1-floor", "맵 14 · 1층에서 본 1.5층: 윤곽만 보임(오른쪽 계단)"],
      ["upper-14-2-stair1", "맵 14 · 계단 첫 칸"],
      ["upper-14-3-stair2", "맵 14 · 계단 둘째 칸"],
      ["upper-14-4-stair3", "맵 14 · 계단 셋째 칸"],
      ["upper-14-5-top", "맵 14 · 1.5층 도착: 몬스터와 상자가 모두 보임"],
      ["upper-14-6-below", "맵 14 · 발판 아래를 지남: 위쪽이 흐려져 전사가 보임"],
      ["upper-18-1-floor", "맵 18 · 1층에서 본 1.5층: 윤곽만 보임(위쪽 계단)"],
      ["upper-18-2-stair1", "맵 18 · 계단 첫 칸"],
      ["upper-18-3-stair2", "맵 18 · 계단 둘째 칸"],
      ["upper-18-4-stair3", "맵 18 · 계단 셋째 칸"],
      ["upper-18-5-top", "맵 18 · 1.5층 도착: 몬스터와 상자가 모두 보임('1층' 표시가 전사 머리 일부를 가림)"],
      ["upper-18-6-below", "맵 18 · 발판 아래를 지남: 위쪽이 흐려져 전사가 보임"],
      ["upper-chest-1-closed", "1.5층(맵 10)의 닫힌 상자"],
      ["upper-chest-2-open", "1.5층 상자를 열어 녹슨 장검을 얻음"],
      ["upper-battle-1-approach", "1.5층(맵 18)에서 고블린 궁수에게 닿기 직전"],
      ["upper-battle-2-menu", "1.5층에서 이어진 전투, 행동 고르기"],
      ["upper-battle-3-hit", "1.5층 전투에서 검 공격으로 10 피해"]
    ],
    movement: [
      ["walk-1", "오른쪽으로 걷는 연속 프레임 1"],
      ["walk-2", "오른쪽으로 걷는 연속 프레임 2"],
      ["walk-3", "오른쪽으로 걷는 연속 프레임 3"],
      ["walk-4", "오른쪽으로 걷는 연속 프레임 4"]
    ],
    pathing: [
      ["chase-1", "전사가 맵에 들어와 말뚝 옆을 걸음(궁수는 말뚝 건너편)"],
      ["chase-2", "추적형 궁수가 알아채고 '!' 표시"],
      ["chase-3", "말뚝에 막혀 아래로 내려감"],
      ["chase-4", "말뚝 아래쪽을 돌아 왼쪽으로 나옴"],
      ["chase-5", "전사 쪽으로 위로 올라옴"],
      ["chase-6", "전사 바로 아래에 닿아 조우 직전"]
    ],
    raid: [
      ["action-20-raid-player", "전사가 멈춰 있던 적에게 다가가 먼저 기습(약점 명중 18 피해)"],
      ["action-21-raid-monster", "멈춰 있던 전사가 다가온 적에게 기습당함(약점 명중 10 피해)"]
    ],
    ambush: [
      ["ambush-1", "어두워진 화면에서 매복이 시작됨"],
      ["ambush-2", "'매복!' 문구와 함께 고블린 도적이 덮쳐 옴"],
      ["ambush-3", "횃불이 다시 켜지고 전투 자세"],
      ["ambush-4", "매복 직후 행동을 고르는 장면"],
      ["ambush-5", "도적의 공격에 8 피해를 입은 순간"]
    ],
    battle: [
      ["action-01-sword", "검 공격: 고블린 투사에게 10 피해"],
      ["action-02-strong", "강공격: 고블린 투사에게 20 피해"],
      ["action-03-aim-menu", "약점 노리기 선택과 성공률 30% 표시"],
      ["action-04-aim-hit", "약점 명중: 1.3배인 13 피해"],
      ["action-05-aim-miss", "약점 노리기가 빗나감"],
      ["action-06-break", "적 브레이크"],
      ["action-07-broken-rest", "브레이크된 적의 행동 불가"],
      ["action-08-broken-double-damage", "브레이크 중 강공격 약점 명중: 52 피해"],
      ["action-09-double-player", "전사의 2회 행동"],
      ["action-10-double-enemy", "적의 2회 행동"],
      ["action-11-bash", "방패 치기: 5 피해"],
      ["action-12-bash-reduced", "방패 치기 턴에 받는 피해 감소"],
      ["action-13-guard", "완전 방어"],
      ["action-14-guard-blocked", "완전 방어로 도적의 공격을 막음"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"],
      ["action-16-potion-drink", "회복약 사용"],
      ["action-17-potion-healed", "회복약 사용 뒤 HP 30 회복"],
      ["action-18-pass-menu", "강공격 다음 턴: 넘기기(숨 고르기)와 가방만 선택 가능"],
      ["action-19-pass", "넘기기로 숨 고르기"],
      ["action-20-raid-player", "전사가 먼저 시작하는 기습 공격"],
      ["action-21-raid-monster", "몬스터가 먼저 시작하는 기습 공격"],
      ["battle-normal-2-aim", "일반 전투에서 약점 노리기 성공률 30% 표시"],
      ["battle-normal-3-miss", "일반 전투에서 약점 공격이 빗나감"],
      ["battle-normal-4-enemy-hit", "일반 전투에서 투사의 공격에 5 피해"]
    ],
    monsters: [
      ["battle-normal-1-menu", "고블린 투사와의 전투"],
      ["battle-normal-5-rogue", "고블린 도적과의 전투(약점 명중)"],
      ["battle-normal-7-archer", "고블린 궁수의 화살 공격"]
    ],
    bosses: [
      ["battle-midboss-hobgoblin-1-menu", "홉 고블린과의 전투 시작"],
      ["battle-midboss-hobgoblin-2-hit", "홉 고블린에게 검 공격으로 12 피해"],
      ["battle-midboss-hobgoblin-3-enemy-hit", "홉 고블린의 망치 공격에 9 피해"],
      ["battle-midboss-rider-1-menu", "고블린 라이더와의 전투 시작"],
      ["battle-midboss-rider-2-bow", "고블린 라이더의 화살 공격에 2 피해"],
      ["battle-midboss-rider-3-melee", "고블린 라이더의 근접 공격에 7 피해"],
      ["battle-finalboss-1-menu", "낙오된 고블린 검사와의 전투 시작"],
      ["battle-finalboss-2-hit", "낙오된 고블린 검사에게 검 공격으로 16 피해"],
      ["battle-finalboss-3-strong", "낙오된 고블린 검사의 강공격에 19 피해"],
      ["trace-hobgoblin", "홉 고블린 맵 옆의 전투 흔적 힌트"],
      ["trace-rider", "고블린 라이더 맵 옆의 전투 흔적 힌트"],
      ["trace-final-boss", "최종보스 맵 옆의 전투 흔적 힌트"],
      ["gate-1-locked", "중간보스 맵에 들어가 문이 잠김"],
      ["gate-2-open", "중간보스를 쓰러뜨린 뒤 문이 열림"]
    ],
    poison: [
      ["poison-explore", "탐색 중 중독: 5걸음마다 1 피해"],
      ["poison-battle", "전투 중 중독: 턴이 끝날 때 2 피해"],
      ["battle-normal-6-poison", "고블린 도적의 독 단검에 중독"]
    ],
    chest: [
      ["chest-1-closed", "닫힌 상자"],
      ["chest-2-open-taken", "상자를 열어 고블린 장검을 얻음"],
      ["chest-3-empty", "비어 있는 열린 상자"],
      ["chest-4-open-shield-left", "가방에 들어가지 않은 철 방패가 상자에 남음"],
      ["chest-5-open-sword-left", "가방에 들어가지 않은 강철 검이 상자에 남음"],
      ["upper-chest-1-closed", "1.5층(맵 10)의 닫힌 상자"],
      ["upper-chest-2-open", "1.5층 상자를 열어 녹슨 장검을 얻음"]
    ],
    glint: [
      ["glint-1-before", "바닥에 놓인 반짝임"],
      ["glint-2-picked", "반짝임을 밟아 회복약을 주움"],
      ["glint-3-bag-full", "가방이 가득 차 회복약을 남겨 둠"]
    ],
    drops: [
      ["drop-1-battle", "고블린 궁수를 쓰러뜨리고 회복약을 얻음"],
      ["drop-2-explore", "탐색으로 돌아온 뒤의 전리품 알림"]
    ],
    bag: [
      ["bag-1-start", "시작 가방: 회복약 2개와 해독제 1개"],
      ["bag-2-found-sword", "녹슨 장검을 고른 상태(가방 8/8)"],
      ["bag-3-worn-sword", "녹슨 장검을 착용한 뒤(벗은 낡은 검이 그 칸에 들어감)"],
      ["bag-4-found-shield", "철 방패를 고른 상태(가방 6/8)"],
      ["bag-5-worn-shield", "철 방패를 착용한 뒤"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"]
    ],
    gear: [
      ["bag-2-found-sword", "상자에서 얻은 녹슨 장검"],
      ["bag-3-worn-sword", "착용한 녹슨 장검"],
      ["bag-4-found-shield", "상자에서 얻은 철 방패"],
      ["bag-5-worn-shield", "착용한 철 방패"],
      ["death-2-sword-intact", "다음 회차: 병사의 검은 그대로, 나무 방패는 조각"],
      ["relic", "중간보스 처치 보상: 성장과 힘의 부적"]
    ],
    potion: [
      ["bag-1-start", "회복약 2개와 해독제 1개로 시작"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"],
      ["action-16-potion-drink", "회복약을 마시는 장면"],
      ["action-17-potion-healed", "회복약 사용 뒤 HP 30 회복"]
    ],
    death: [
      ["death-1-screen", "사망 화면: 재시작 버튼만 표시"],
      ["death-2-sword-intact", "다음 회차: 병사의 검은 그대로이고 나무 방패는 조각"],
      ["death-3-sword-recovered", "병사의 검을 회수"],
      ["death-4-both-broken", "시작 장비로 사망해 검과 방패가 모두 조각"],
      ["death-5-nothing-left", "조각을 밟았을 때 회수할 것이 없다는 안내"],
      ["death-6-both-intact", "강철 검과 철 방패가 그대로 바닥에 떨어져 있음"],
      ["death-7-both-recovered", "검을 회수해 착용한 뒤 방패도 회수"]
    ],
    clear: [
      ["clear", "최종보스 낙오된 고블린 검사를 실제로 처치한 클리어 화면"]
    ]
  };

  var sceneVideos = {
    floor15: [
      { file: "clip-stairs", durationMs: 5534, caption: "5.53초 · 맵 6 계단으로 1.5층에 올라 위가 보이고, 다시 내려오면 가려짐" },
      { file: "clip-below", durationMs: 5800, caption: "5.80초 · 맵 6의 1.5층 발판 아래를 지나가며 위쪽이 흐려짐" },
      { file: "clip-upper-battle", durationMs: 8000, caption: "8.00초 · 1.5층(맵 18)에서 고블린 궁수와 전투" }
    ],
    movement: [
      { file: "clip-walk", durationMs: 10334, caption: "10.33초 · 시작 맵을 걷다가 위쪽 출구로 맵 14에 들어가는 이동과 따라가는 화면" }
    ],
    pathing: [
      { file: "clip-chase", durationMs: 6534, caption: "6.53초 · 추적형 궁수가 말뚝을 돌아 다가와 전사를 기습함" }
    ],
    raid: [
      { file: "clip-raid-player", durationMs: 6734, caption: "6.73초 · 멈춰 있던 궁수에게 다가가 전사가 먼저 기습" },
      { file: "clip-raid-monster", durationMs: 7067, caption: "7.07초 · 멈춰 있던 전사가 다가온 도적에게 기습당하고 독 단검에도 맞음" }
    ],
    ambush: [
      { file: "clip-ambush", durationMs: 6734, caption: "6.73초 · 반짝임을 줍고 걷다가 매복한 고블린 투사를 만남" }
    ],
    battle: [
      { file: "clip-battle", durationMs: 7800, caption: "7.80초 · 도적과의 전투에서 검 공격과 강공격으로 승리하고 전리품 획득" }
    ]
  };

  function createFigure(media, caption, isVideo) {
    var figure = document.createElement("figure");
    if (isVideo) figure.className = "video-figure";
    figure.appendChild(media);
    var figcaption = document.createElement("figcaption");
    if (isVideo) {
      var badge = document.createElement("span");
      badge.className = "video-badge";
      badge.textContent = "영상";
      figcaption.appendChild(badge);
    }
    var description = document.createElement("p");
    description.textContent = caption;
    figcaption.appendChild(description);
    figure.appendChild(figcaption);
    return figure;
  }

  function renderSceneGalleries() {
    latestPanel.querySelectorAll(".scene-gallery[data-scene]").forEach(function (gallery) {
      var category = gallery.getAttribute("data-scene");
      var videos = sceneVideos[category] || [];
      var captures = sceneCaptures[category] || [];

      if (videos.length === 0 && captures.length === 0) {
        var note = document.createElement("p");
        note.className = "no-photos";
        note.textContent = "v0.5.0 사진·영상 준비 중";
        gallery.replaceChildren(note);
        return;
      }

      var grid = document.createElement("div");
      grid.className = "photo-grid";

      videos.forEach(function (clip) {
        var image = document.createElement("img");
        image.src = "videos/v0.5.0/" + clip.file + ".webp?v=" + assetVersion;
        image.alt = clip.caption;
        image.loading = "lazy";
        image.decoding = "async";
        grid.appendChild(createFigure(image, clip.caption, true));
      });

      captures.forEach(function (capture) {
        var image = document.createElement("img");
        image.src = "images/v0.5.0/" + capture[0] + ".webp";
        image.alt = capture[1];
        image.loading = "lazy";
        image.decoding = "async";
        grid.appendChild(createFigure(image, capture[1], false));
      });

      gallery.replaceChildren(grid);
    });
  }

  latestPanel.querySelectorAll("#rooms img").forEach(function (image) {
    image.loading = "lazy";
    image.decoding = "async";
  });

  function groupsFor(version) {
    return menus[version] || [
      ["개요", [["overview", "개요"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ];
  }

  function firstCategory(version) {
    return groupsFor(version)[0][1][0][0];
  }

  function setMenu(version, category) {
    menu.innerHTML = groupsFor(version).map(function (group) {
      var isActive = group[1].some(function (item) { return item[0] === category; });
      var links = group[1].map(function (item) {
        var active = item[0] === category ? ' class="active"' : "";
        var current = item[0] === category ? ' aria-current="location"' : "";
        return '<a' + active + current + ' href="#' + version + "/" + item[0] + '">' + item[1] + "</a>";
      }).join("");
      return '<details class="menu-group' + (isActive ? " active-group" : "") + '" name="category-menu-group"><summary>' +
        group[0] + '</summary><div class="menu-links">' + links + "</div></details>";
    }).join("");
  }

  function parseHash() {
    var match = /^#(v\d+\.\d+\.\d+)(?:\/([a-z0-9-]+))?$/.exec(location.hash);
    return match ? { version: match[1], category: match[2] || null } : { version: latest, category: null };
  }

  function updateTerminology(value) {
    return value
      .replace(/방(?=$|[\s.,!?·:;()[\]{}]|은|이|을|에|에서|으로|과|마다|의|만|까지|도|부터|처럼|인|입|하고|보다|당|끼리|조차|뿐)/g, function (match, offset, text) {
        return offset > 0 && text.charAt(offset - 1) === "가" ? match : "맵";
      })
      .replace(/한\s*층/g, "한 스테이지")
      .replace(/(\d+(?:\.\d+)?)\s*층/g, function (match, num) {
        return num === "1" || num.indexOf(".") !== -1 ? match : num + "스테이지";
      })
      .replace(/층당/g, "스테이지당");
  }

  function normalizeArchive(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) walker.currentNode.textContent = updateTerminology(walker.currentNode.textContent);
    root.querySelectorAll("[alt], [title], [aria-label]").forEach(function (element) {
      ["alt", "title", "aria-label"].forEach(function (attribute) {
        if (element.hasAttribute(attribute)) {
          element.setAttribute(attribute, updateTerminology(element.getAttribute(attribute)));
        }
      });
    });
  }

  function loadArchive(version) {
    if (!archiveCache[version]) {
      var file = archiveFiles[version];
      archiveCache[version] = fetch(file + "?v=" + assetVersion).then(function (response) {
        if (!response.ok) throw new Error("Archive request failed: " + response.status);
        return response.text();
      }).then(function (markup) {
        var documentArchive = new DOMParser().parseFromString(markup, "text/html");
        var source = version === "v0.2.4"
          ? documentArchive.querySelector("main")
          : documentArchive.querySelector("#latest-panel");
        if (!source) throw new Error("Archive content is missing: " + version);

        if (version === "v0.2.4") {
          var archiveStyle = documentArchive.querySelector("style");
          if (archiveStyle && !document.getElementById("archive-v0-2-4-styles")) {
            var style = document.createElement("style");
            style.id = "archive-v0-2-4-styles";
            style.textContent = archiveStyle.textContent;
            document.head.appendChild(style);
          }
        }

        var content = document.createElement("div");
        content.className = "archive-content archive-" + version.replace(/\./g, "-");
        Array.from(source.children).forEach(function (child) {
          if (child.tagName === "SECTION") content.appendChild(child.cloneNode(true));
        });
        normalizeArchive(content);
        return content;
      });
    }
    return archiveCache[version].then(function (content) { return content.cloneNode(true); });
  }

  function closeAllMenus(except) {
    menu.querySelectorAll("details[open]").forEach(function (details) {
      if (details !== except) details.open = false;
    });
  }

  function getStickyOffset() {
    var topH = topbar ? topbar.offsetHeight : 78;
    var banH = banner.hidden ? 0 : banner.offsetHeight;
    var menuH = menu ? menu.offsetHeight : 0;
    return Math.ceil(topH + banH + menuH);
  }

  function scrollToSection(container, category, instant) {
    var currentVersion = select.value || latest;
    if (!category || category === firstCategory(currentVersion)) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    var target = container.querySelector('[id="' + category + '"]');
    if (!target) return;
    var doScroll = function () {
      updateBannerHeight();
      var offset = getStickyOffset() + 12;
      var y = Math.max(0, Math.round(target.getBoundingClientRect().top + window.scrollY - offset));
      window.scrollTo({ top: y, behavior: instant ? "instant" : "smooth" });
    };
    requestAnimationFrame(function () {
      doScroll();
      if (instant) {
        requestAnimationFrame(doScroll);
        window.setTimeout(doScroll, 250);
      }
    });
  }

  function setLatestSectionsHidden(hidden) {
    latestPanel.querySelectorAll("section[id]").forEach(function (section) {
      if (hidden && !section.id.startsWith("current-")) {
        section.id = "current-" + section.id;
      } else if (!hidden && section.id.startsWith("current-")) {
        section.id = section.id.slice(8);
      }
    });
  }

  function showArchive(version, category) {
    setLatestSectionsHidden(true);
    latestPanel.hidden = true;
    alternate.hidden = false;
    alternate.replaceChildren();

    if (archiveFiles[version]) {
      loadArchive(version).then(function (content) {
        if (select.value !== version || parseHash().version !== version) return;
        alternate.replaceChildren(content);
        scrollToSection(alternate, category, true);
      }).catch(function (error) {
        if (select.value !== version || parseHash().version !== version) return;
        var message = document.createElement("p");
        message.className = "archive-error";
        message.textContent = "이전 버전을 불러오지 못했습니다.";
        alternate.replaceChildren(message);
        console.error(error);
      });
      return;
    }

    alternate.innerHTML =
      '<section id="overview" class="alternate"><h2>' + version + ' 요약</h2><p class="lead">' +
      (summaries[version] || "이전 버전 요약") +
      '</p><p class="no-photos">사진 없음. 이 버전은 사진이 제공되지 않았습니다.</p></section>' +
      '<section id="updates" class="alternate"><h2>업데이트</h2><p>이 버전의 주요 변경 사항입니다.</p></section>';
    scrollToSection(alternate, category, true);
  }

  function showLatest(category) {
    setLatestSectionsHidden(false);
    latestPanel.hidden = false;
    alternate.hidden = true;
    scrollToSection(latestPanel, category, false);
  }

  function updateBannerHeight() {
    var height = banner.hidden ? 0 : banner.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--old-banner-height", height + "px");
    document.documentElement.style.setProperty("--sticky-offset", getStickyOffset() + "px");
  }

  function render() {
    var state = parseHash();
    var version = state.version;
    var category = state.category;
    if (!document.querySelector('option[value="' + version + '"]')) version = latest;

    var items = groupsFor(version).reduce(function (all, group) {
      return all.concat(group[1]);
    }, []);
    if (!category || !items.some(function (item) { return item[0] === category; })) {
      category = firstCategory(version);
    }
    if (location.hash !== "#" + version + "/" + category) {
      history.replaceState(null, "", "#" + version + "/" + category);
    }

    select.value = version;
    banner.hidden = version === latest;
    document.body.classList.toggle("has-old-version", version !== latest);
    updateBannerHeight();
    setMenu(version, category);
    if (version === latest) showLatest(category);
    else showArchive(version, category);
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  }

  menu.addEventListener("toggle", function (event) {
    var target = event.target;
    if (!target || target.tagName !== "DETAILS" || !target.open) return;
    closeAllMenus(target);
  }, true);
  menu.addEventListener("click", function (event) {
    var summary = event.target.closest("summary");
    if (summary) {
      var details = summary.closest("details");
      if (details && !details.open) closeAllMenus(details);
      return;
    }
    var link = event.target.closest("a");
    if (!link) return;
    closeAllMenus();
    if (link.getAttribute("href") === location.hash) {
      var state = parseHash();
      if (state.version === latest) showLatest(state.category);
      else scrollToSection(alternate, state.category, false);
    }
  });
  document.addEventListener("click", function (event) {
    if (!menu.contains(event.target)) closeAllMenus();
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeAllMenus();
  });

  select.addEventListener("change", function () {
    closeAllMenus();
    location.hash = "#" + select.value + "/" + firstCategory(select.value);
  });
  latestButton.addEventListener("click", function () {
    closeAllMenus();
    location.hash = "#" + latest + "/" + firstCategory(latest);
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", function () {
    updateBannerHeight();
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  });
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(updateBannerHeight);
    ro.observe(banner);
    if (topbar) ro.observe(topbar);
    ro.observe(menu);
  }

  renderSceneGalleries();
  if (!location.hash) location.replace("#" + latest + "/" + firstCategory(latest));
  else render();
})();
