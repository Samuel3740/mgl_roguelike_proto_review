(function () {
  "use strict";

  var latest = "v0.8.2";
  var assetVersion = "20270102-1";
  var videoAssetVersion = "20270102-1";
  var v081VideoVersion = "20261231-1";
  var EN = window.REVIEW_I18N_EN || null;

  var v082Images = {
    "action-07-broken-rest": 1, "action-08-broken-double-damage": 1, "action-21-raid-monster": 1,
    "ambush-1": 1, "ambush-2": 1, "ambush-3": 1, "ambush-4": 1, "ambush-5": 1,
    "battle-midboss-rider-1-menu": 1, "battle-midboss-rider-2-bow": 1,
    "chase-1": 1, "chase-2": 1, "chase-3": 1, "chase-4": 1, "chase-5": 1, "chase-6": 1,
    "chest-4-open-shield-left": 1, "clear": 1,
    "damage-rider-bow": 1, "damage-rider-melee": 1,
    "gate-1-locked": 1, "glint-3-bag-full": 1,
    "map-03": 1, "map-06": 1, "map-10": 1, "map-13": 1, "map-17": 1, "map-19": 1, "map-20": 1,
    "map-whole-03": 1, "map-whole-06": 1, "map-whole-10": 1, "map-whole-13": 1, "map-whole-17": 1, "map-whole-19": 1, "map-whole-20": 1,
    "number-03": 1, "number-18": 1,
    "panel-2-faded": 1, "panel-4-floor-solid": 1,
    "pick-full": 1, "restart-number-2-after": 1,
    "shine-corpse-1-far": 1, "shine-corpse-2-fading": 1, "shine-corpse-3-near": 1,
    "shine-gear-1-far": 1, "shine-gear-2-fading": 1, "shine-gear-3-near": 1,
    "stage-blocked-2": 1, "sword-5-steel": 1,
    "sword-combo-1": 1, "sword-combo-2": 1, "sword-combo-3": 1, "sword-combo-4": 1, "sword-combo-5": 1, "sword-combo-6": 1,
    "upper-06-7-corner": 1,
    "upper-10-1-floor": 1, "upper-10-2-stair1": 1, "upper-10-3-stair2": 1, "upper-10-4-stair3": 1,
    "upper-10-5-top": 1, "upper-10-6-below": 1, "upper-10-whole": 1,
    "upper-18-7-bridge": 1, "upper-18-8-bridge-below": 1,
    "upper-battle-1-approach": 1, "upper-battle-2-menu": 1, "upper-battle-3-hit": 1
  };
  var v082Videos = {
    "clip-below": 1,
    "clip-chase": 1,
    "clip-chest-room": 1,
    "clip-raid-monster": 1,
    "clip-restart-number": 1,
    "clip-upper-battle": 1
  };

  var koMenus = {
    "v0.8.2": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["무기와 손", [["weapons", "손과 검 7종"], ["enemy-weapons", "몬스터 6종 무기"]]],
      ["창 흐려짐", [["ui-fade", "체력 창과 지도 흐려짐"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["맵 번호", [["map-numbers", "맵 번호와 재시작"]]],
      ["1.5층", [["floor-15", "1.5층 모양과 시야"]]],
      ["함정", [["traps", "함정"]]],
      ["반짝임 거리", [["shine-range", "반짝임 거리"]]],
      ["상태 안내", [["notices", "짧은 상태 안내"]]],
      ["줍기", [["pickup", "상호작용과 주변 물건"], ["pickup-room", "자리 만들기와 배치 제한"], ["pickup-putdown", "내려놓기와 시체 회수"]]],
      ["탐색", [["movement", "이동과 카메라"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자 열기와 맡기기"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도와 피해"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.8.1": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["무기와 손", [["weapons", "손과 검 7종"], ["enemy-weapons", "몬스터 6종 무기"]]],
      ["창 흐려짐", [["ui-fade", "체력 창과 지도 흐려짐"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["맵 번호", [["map-numbers", "맵 번호와 재시작"]]],
      ["1.5층", [["floor-15", "1.5층 모양과 시야"]]],
      ["함정", [["traps", "함정"]]],
      ["반짝임 거리", [["shine-range", "반짝임 거리"]]],
      ["상태 안내", [["notices", "짧은 상태 안내"]]],
      ["줍기", [["pickup", "상호작용과 주변 물건"], ["pickup-room", "자리 만들기와 배치 제한"], ["pickup-putdown", "내려놓기와 시체 회수"]]],
      ["탐색", [["movement", "이동과 카메라"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자 열기와 맡기기"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도와 피해"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.7.0": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["맵 번호", [["map-numbers", "맵 번호와 재시작"]]],
      ["1.5층", [["floor-15", "1.5층 구조와 시야"]]],
      ["함정", [["traps", "함정"]]],
      ["반짝임 거리", [["shine-range", "반짝임 거리"]]],
      ["상태 안내", [["notices", "짧은 상태 안내"]]],
      ["줍기", [["pickup", "상호작용과 주변 물건"], ["pickup-room", "자리 만들기와 배치 제한"], ["pickup-putdown", "내려놓기와 시체 회수"]]],
      ["탐색", [["movement", "이동과 카메라"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자 열기와 맡기기"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도와 피해"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.6.0": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["1.5층", [["floor-15", "1.5층 구조와 시야"]]],
      ["전사", [["warrior", "전사 전·후 비교"]]],
      ["상태 안내", [["notices", "짧은 상태 안내"]]],
      ["줍기", [["pickup", "상호작용과 주변 물건"], ["pickup-room", "자리 만들기와 배치 제한"], ["pickup-putdown", "내려놓기와 시체 회수"]]],
      ["탐색", [["movement", "이동과 카메라"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자 열기와 맡기기"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.5.0": [
      ["개요와 조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["막힌 길", [["blocked", "막힌 길"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["1.5층", [["floor-15", "1.5층 구조와 시야"]]],
      ["탐색", [["movement", "이동과 카메라"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도"]]],
      ["업데이트", [["updates", "업데이트"]]]
    ],
    "v0.4.0": [
      ["개요·조작", [["overview", "개요와 조작"]]],
      ["스테이지", [["map", "스테이지 배치와 지도"]]],
      ["맵", [["rooms", "맵 20가지"], ["objects", "장애물과 바닥 장식"]]],
      ["탐색", [["movement", "이동"]]],
      ["매복과 추적", [["pathing", "배회와 추적"], ["raid", "기습"], ["ambush", "이동 중 매복"]]],
      ["전투", [["battle", "전투 규칙과 행동"], ["monsters", "일반 몬스터 3종"], ["bosses", "보스와 흔적·잠긴 문"], ["poison", "중독"]]],
      ["아이템", [["chest", "상자"], ["glint", "반짝임"], ["drops", "몬스터 드롭"], ["gear", "장비·내구도·유물"], ["potion", "회복약·해독제"]]],
      ["가방", [["bag", "가방"]]],
      ["진행", [["death", "사망과 장비 회수"], ["clear", "클리어"], ["difficulty", "난이도"]]],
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
    "v0.8.1": "historical-v0.8.1.html",
    "v0.7.0": "historical-v0.7.0.html",
    "v0.6.0": "historical-v0.6.0.html",
    "v0.5.0": "historical-v0.5.0.html",
    "v0.4.0": "historical-v0.4.0.html",
    "v0.3.0": "historical-v0.3.0.html",
    "v0.2.4": "historical-v0.2.4.html"
  };

  var koSummaries = {
    "v0.2.3": "v0.2.3에서는 전투 승리 후 회복량을 12에서 11로 낮췄습니다.",
    "v0.2.2": "v0.2.2에서는 4×4 가방과 바닥 반짝임·상자 줍기, 드롭 가방 입장과 사망 장비를 추가했습니다.",
    "v0.2.1": "v0.2.1에서는 고블린 6종의 행동과 예고, 독, 완전 방어와 강공격을 추가했습니다.",
    "v0.2.0": "v0.2.0에서는 고블린 6종의 그림과 움직임, 고블린 소굴을 추가했습니다.",
    "v0.1.0": "v0.1.0은 2.5D 탐색과 1인칭 전투를 갖춘 첫 버전입니다."
  };

  // [fileId, koCaption, optionalCaptionKey]
  var sceneCaptures = {
    overview: [
      ["sword-5-steel", "손이 손잡이를 감싸 쥐고 검날이 정면의 적을 향하는 전투 기본 자세 (강철 검 +4, HP 100/100)", "overview-sword"],
      ["upper-18-7-bridge", "맵 18의 폭 2칸 다리로 이어진 1.5층 (HP 62/100)", "overview-bridge"],
      ["panel-2-faded", "체력 창 뒤에 몬스터가 있을 때 창이 서서히 흐려져 뒤가 보임 (HP 80/100)", "overview-panel"],
      ["map-01", "시작 맵의 HUD, 4×3 스테이지 지도, 바닥 중앙의 맵 번호 1", "overview-start"]
    ],
    swords: [
      ["sword-1-old", "낡은 검 (공격 +0): 기본 자세 — 손잡이를 감싸 쥐고 날이 적을 향함 (HP 92/100)"],
      ["sword-2-goblin", "고블린 장검 (공격 +1): 기본 자세 (HP 90/100)"],
      ["sword-3-rusty", "녹슨 장검 (공격 +2): 기본 자세 (HP 95/100)"],
      ["sword-4-soldier", "병사의 검 (공격 +3): 기본 자세 (HP 80/100)"],
      ["sword-5-steel", "강철 검 (공격 +4): 기본 자세 (시드 85, HP 100/100)"],
      ["sword-6-rare", "희귀 검 (+6): 기본 자세 — 현재 게임에서 나오지 않음 (꾸밈: 시험용 장비·수치 적용)"],
      ["sword-7-legend", "전설 검 (+10): 기본 자세 — 현재 게임에서 나오지 않음 (꾸밈: 시험용 장비·수치 적용)"]
    ],
    "sword-combo": [
      ["sword-combo-1", "검 공격 1/6 · 대기: 행동을 고르는 기본 자세 (병사의 검 +3, HP 64/110)"],
      ["sword-combo-2", "검 공격 2/6 · 들기: 검을 세워 드는 동안에도 손이 손잡이를 잡음"],
      ["sword-combo-3", "검 공격 3/6 · 휘두르기: 검날이 정면으로 나가며 내려옴"],
      ["sword-combo-4", "검 공격 4/6 · 타격: 고블린 투사에게 15 피해"],
      ["sword-combo-5", "검 공격 5/6 · 지나감: 검이 반대쪽으로 지나간 뒤"],
      ["sword-combo-6", "검 공격 6/6 · 돌아옴: 기본 자세로 돌아가는 중"]
    ],
    "enemy-weapons": [
      ["enemy-fighter-1-rest", "고블린 투사 · 기본 자세 (HP 100/100)"],
      ["enemy-fighter-2-attack", "고블린 투사 · 공격: 큰 칼이 정면으로 내려오는 순간 (5 피해)"],
      ["enemy-rogue-1-rest", "고블린 도적 · 기본 자세 (HP 56/110)"],
      ["enemy-rogue-2-attack", "고블린 도적 · 공격: 단검이 정면으로 나오는 순간 (7 피해)"],
      ["enemy-rogue-3-poison", "고블린 도적 · 독 단검: 독이 묻은 단검이 앞으로 나오는 순간 (8 피해)"],
      ["enemy-archer-1-rest", "고블린 궁수 · 기본 자세 (HP 100/100)"],
      ["enemy-archer-2-draw", "고블린 궁수 · 활을 정면으로 당김"],
      ["enemy-archer-3-arrow", "고블린 궁수 · 화살이 정면으로 날아옴 (10 피해)"],
      ["battle-midboss-hobgoblin-1-menu", "홉 고블린 · 기본 자세 (HP 100/100)", "enemy-hobgoblin-1-rest"],
      ["enemy-hobgoblin-2-attack", "홉 고블린 · 공격: 큰 망치가 정면으로 내려오는 순간 (15 피해)"],
      ["enemy-hobgoblin-3-strong", "홉 고블린 · 강공격: 큰 망치가 빛나며 정면으로 내려옴 (32 피해, HP 85/100)"],
      ["enemy-rider-1-rest", "고블린 라이더 · 기본 자세 (HP 56/100)"],
      ["enemy-rider-2-bow", "고블린 라이더 · 활을 당겨 정면 조준 (2 피해)"],
      ["enemy-rider-3-melee", "고블린 라이더 · 근접 공격: 칼이 정면으로 나오는 순간 (12 피해, HP 50/100)"],
      ["enemy-swordsman-1-rest", "낙오된 고블린 검사 · 기본 자세 (HP 62/110)"],
      ["enemy-swordsman-2-attack", "낙오된 고블린 검사 · 공격: 검이 정면으로 내려오는 순간 (8 피해)"],
      ["enemy-swordsman-3-strong", "낙오된 고블린 검사 · 강공격: 불붙은 검이 정면으로 내려옴 (19 피해, HP 51/110)"]
    ],
    "ui-fade": [
      ["panel-1-solid", "맵 14 1.5층: 창 뒤에 아무것도 없어 체력 창과 지도 모두 불투명 유지 (HP 63/110)"],
      ["panel-2-faded", "맵 14 1.5층: 체력 창 뒤 구석에 몬스터가 있어 체력 창만 흐려지고 뒤가 보임 (시드 31, 글자 유지, HP 80/100)"],
      ["panel-3-map-faded", "맵 18 다리 위: 지도 뒤에 몬스터와 상자가 있어 지도만 흐려짐 (길·표시 유지, HP 100/100)"],
      ["panel-4-floor-solid", "맵 14 1층: 같은 몬스터가 1.5층에 있어 보이지 않으므로 체력 창이 흐려지지 않음 (시드 31, HP 80/100)"]
    ],
    map: [
      ["map-01", "시드 1: 맵 8개, 중간보스 (1,0), 위와 오른쪽 출구", "stage-start-1"],
      ["stage-start-2", "시드 2: 맵 9개, 중간보스 (2,2), 오른쪽 출구"],
      ["stage-start-3", "시드 3: 맵 7개, 중간보스 (3,1), 위쪽 출구"],
      ["stage-explored-1", "시드 1: 다녀온 맵 7곳과 길이 지도에 그려짐"],
      ["stage-explored-2", "시드 2: 다녀온 맵 8곳과 길이 지도에 그려짐"],
      ["stage-explored-3", "시드 3: 다녀온 맵 6곳과 길이 지도에 그려짐"],
      ["stage-final-boss", "시드 1: 오른쪽 위 (3,0) 최종보스 맵 입장"],
      ["stage-blocked-1", "지도에 막힌 길(무너진 돌) 한 곳이 끊긴 길로 표시됨"],
      ["stage-blocked-2", "지도에 막힌 길 두 곳(모두 철문)이 끊긴 길로 표시됨 (시드 6, 맵 15, HP 64/110)"]
    ],
    blocked: [
      ["blocked-rubble-up", "위쪽 길이 무너진 돌로 막힘(밀면 짧은 안내 글자 표시)"],
      ["blocked-rubble-down", "아래쪽 길이 무너진 돌로 막힘(짧은 안내 글자가 전사와 돌을 가리지 않음)"],
      ["blocked-rubble-left", "왼쪽 길이 무너진 돌로 막힘"],
      ["blocked-rubble-right", "오른쪽 길이 무너진 돌로 막힘"],
      ["blocked-gate-up", "위쪽 길이 쇠사슬로 감긴 녹슨 철문으로 막힘"],
      ["blocked-gate-down", "아래쪽 길이 쇠사슬 철문으로 막힘(짧은 안내 글자가 전사와 철문을 가리지 않음)"],
      ["blocked-gate-left", "왼쪽 길이 쇠사슬 철문으로 막힘"],
      ["blocked-gate-right", "오른쪽 길이 쇠사슬 철문으로 막힘"],
      ["stage-blocked-1", "다녀온 맵의 막힌 길(무너진 돌)이 지도에 끊긴 길로 표시됨"],
      ["stage-blocked-2", "다녀온 맵의 막힌 길 두 곳(철문)이 지도에 끊긴 길로 표시됨 (시드 6, 맵 15, HP 64/110)"]
    ],
    rooms: [
      ["map-01", "1 · 시작 맵: 보급품과 부서진 기둥"],
      ["map-02", "2 · 중간보스 맵: 입장 직후 잠긴 문과 짧은 안내 글자"],
      ["map-03", "3 · 최종보스 맵: 기둥 홀 (시드 87, HP 55/110)"],
      ["map-04", "4 · 기둥 두 줄과 부러진 밑동"],
      ["map-05", "5 · 흩어진 바위"],
      ["map-06", "6 · 철창 울타리 두 줄과 ㄱ자 1.5층(39칸)"],
      ["map-07", "7 · 앞쪽 양 구석의 감방"],
      ["map-08", "8 · 가운데를 두른 무너진 벽"],
      ["map-09", "9 · 벽 조각 사이의 넓은 길"],
      ["map-10", "10 · 한쪽 구석이 무너진 맵과 안마당을 두른 ㄷ자 1.5층(39칸)"],
      ["map-11", "11 · 비스듬한 말뚝 줄"],
      ["map-12", "12 · 뒤쪽에 쌓인 훔친 물건"],
      ["map-13", "13 · 가운데를 도는 벽 네 개(번호는 상자와 몬스터에 일부 가림)"],
      ["map-14", "14 · 석순 밭과 앞으로 갈수록 좁아지는 계단꼴 1.5층(38칸)"],
      ["map-15", "15 · 뒤쪽과 앞쪽의 감방"],
      ["map-16", "16 · 말뚝 방책 두 줄"],
      ["map-17", "17 · 쓰러진 기둥"],
      ["map-18", "18 · 오두막 야영지와 폭 2칸 다리로 이은 1.5층(40칸)"],
      ["map-19", "19 · 오른쪽 출구 앞의 초승달 바위"],
      ["map-20", "20 · 위아래 출구 뒤의 벽 길"]
    ],
    objects: [
      ["map-04", "기둥 두 줄과 부러진 밑동"],
      ["map-05", "중앙 둘레의 흩어진 바위"],
      ["map-07", "앞쪽 양 구석의 철창 감방"],
      ["map-11", "사선으로 놓인 말뚝 줄"],
      ["map-17", "부서진 기둥과 쓰러진 기둥"],
      ["map-18", "오두막 야영지와 다리로 이은 1.5층"]
    ],
    "map-numbers": [
      ["map-01", "맵 1 바닥 번호 (전사가 중앙에 서 있어도 읽힘)", "number-01"],
      ["number-02", "맵 2 바닥 번호 (가운데에 중간보스가 서 있어도 읽힘)"],
      ["number-03", "맵 3 바닥 번호 (가운데에 최종보스가 서 있어도 읽힘, 시드 52, HP 60/110)"],
      ["number-04", "맵 4 바닥 번호"],
      ["number-05", "맵 5 바닥 번호"],
      ["number-06", "맵 6 바닥 번호"],
      ["number-07", "맵 7 바닥 번호"],
      ["number-08", "맵 8 바닥 번호"],
      ["number-09", "맵 9 바닥 번호"],
      ["number-10", "맵 10 바닥 번호"],
      ["number-11", "맵 11 바닥 번호"],
      ["number-12", "맵 12 바닥 번호"],
      ["number-13", "맵 13 바닥 번호"],
      ["number-14", "맵 14 바닥 번호"],
      ["number-15", "맵 15 바닥 번호"],
      ["number-16", "맵 16 바닥 번호"],
      ["number-17", "맵 17 바닥 번호"],
      ["number-18", "맵 18 바닥 번호 (시드 90, HP 62/100)"],
      ["number-19", "맵 19 바닥 번호"],
      ["number-20", "맵 20 바닥 번호"]
    ],
    floor15: [
      ["upper-06-1-floor", "맵 6 · 1층: ㄱ자 1.5층의 바닥과 장애물만 희미하고 몬스터와 상자는 보이지 않음"],
      ["upper-06-2-stair1", "맵 6 · 계단 첫 칸"],
      ["upper-06-3-stair2", "맵 6 · 계단 둘째 칸"],
      ["upper-06-4-stair3", "맵 6 · 계단 셋째 칸"],
      ["upper-06-5-top", "맵 6 · 1.5층 도착: 몬스터와 상자가 모두 보이고 1층은 어두워짐"],
      ["upper-06-6-below", "맵 6 · 발판 아래 통과: 위쪽이 흐려져 전사가 보임"],
      ["upper-06-7-corner", "맵 6 · ㄱ자 1.5층이 꺾인 안쪽의 1층에 선 전사 (시드 20, HP 63/110)"],
      ["upper-06-whole", "맵 6 · ㄱ자 1.5층 전체(39칸) (꾸밈: 카메라만 옮김)"],
      ["upper-10-1-floor", "맵 10 · 1층: ㄷ자 1.5층 바닥과 장애물만 희미하게 보임 (시드 78)"],
      ["upper-10-2-stair1", "맵 10 · 계단 첫 칸"],
      ["upper-10-3-stair2", "맵 10 · 계단 둘째 칸"],
      ["upper-10-4-stair3", "맵 10 · 계단 셋째 칸"],
      ["upper-10-5-top", "맵 10 · 1.5층 도착: 바닥·장애물·가까운 몬스터가 보이고 1층은 어두워짐(앞쪽 상자는 화면 아래쪽 밖에 있어 아래 전체 사진에서 확인)"],
      ["upper-10-6-below", "맵 10 · 발판 아래 통과: 위쪽이 흐려져 전사가 보임"],
      ["upper-10-7-courtyard", "맵 10 · ㄷ자 1.5층이 세 면에서 두른 안마당(1층)에 선 전사 (HP 62/100)"],
      ["upper-10-8-courtyard-from-above", "맵 10 · 1.5층에서 내려다본 안마당: 1층이 어둡게 보임 (HP 62/100)"],
      ["upper-10-whole", "맵 10 · 안마당을 두른 ㄷ자 1.5층 전체(39칸, 아래쪽 상자 포함) (꾸밈: 카메라만 옮김)"],
      ["upper-14-1-floor", "맵 14 · 1층: 계단꼴 1.5층 바닥과 장애물만 희미하게 보임"],
      ["upper-14-2-stair1", "맵 14 · 계단 첫 칸"],
      ["upper-14-3-stair2", "맵 14 · 계단 둘째 칸"],
      ["upper-14-4-stair3", "맵 14 · 계단 셋째 칸"],
      ["upper-14-5-top", "맵 14 · 1.5층 도착: 몬스터와 상자가 모두 보이고 1층은 어두워짐"],
      ["upper-14-6-below", "맵 14 · 발판 아래 통과: 위쪽이 흐려져 전사가 보임"],
      ["upper-14-7-corner", "맵 14 · 계단꼴 1.5층이 꺾인 안쪽의 1층에 선 전사 (HP 65/100)"],
      ["upper-14-whole", "맵 14 · 앞으로 갈수록 좁아지는 계단꼴 1.5층 전체(38칸) (꾸밈: 카메라만 옮김)"],
      ["upper-18-1-floor", "맵 18 · 1층: 다리로 이어진 1.5층 바닥과 장애물만 희미하게 보임"],
      ["upper-18-2-stair1", "맵 18 · 계단 첫 칸"],
      ["upper-18-3-stair2", "맵 18 · 계단 둘째 칸"],
      ["upper-18-4-stair3", "맵 18 · 계단 셋째 칸"],
      ["upper-18-5-top", "맵 18 · 1.5층 도착: 몬스터와 상자가 모두 보이고 1층은 어두워짐"],
      ["upper-18-6-below", "맵 18 · 발판 아래 통과: 위쪽이 흐려져 전사가 보임"],
      ["upper-18-7-bridge", "맵 18 · 두 발판을 잇는 폭 2칸 다리 위에 선 전사 (시드 90, HP 62/100)"],
      ["upper-18-8-bridge-below", "맵 18 · 다리 아래 통과: 다리가 흐려져 아래의 전사가 보임 (시드 90, HP 62/100)"],
      ["upper-18-whole", "맵 18 · 다리로 이은 두 발판 1.5층 전체(40칸) (꾸밈: 카메라만 옮김)"],
      ["upper-chest-1-closed", "1.5층(맵 6)의 닫힌 상자와 버튼 안내 (HP 44/110)"],
      ["upper-chest-2-open", "1.5층 상자를 열면 상자 안(3×4)과 가방이 나란히 열림"],
      ["upper-battle-1-approach", "1.5층(맵 14, 시드 7)에서 몬스터에게 닿기 직전 (HP 95/100)"],
      ["upper-battle-2-menu", "1.5층에서 이어진 전투, 행동 고르기 (다가간 전사의 기습 12 피해로 고블린 궁수 HP 24/36, 전사 HP 95/100)"],
      ["upper-battle-3-hit", "1.5층 전투에서 검 공격 (12 피해, 화살 -10 피해, HP 85/100)"]
    ],
    traps: [
      ["trap-1-before", "함정을 밟기 전: 바닥의 녹슨 쇠 덫은 처음부터 보임 (HP 100/100)"],
      ["trap-2-snap", "함정을 밟은 순간: 덫이 닫히며 피해 10을 입고 묶임 (HP 90/100)"],
      ["trap-3-held", "묶인 중: 남은 시간(1.5초) 표시, 움직일 수 없음 (HP 90/100)"],
      ["trap-4-free", "풀린 뒤: 다시 이동 가능, 닫힌 덫은 남고 다시 작동하지 않음 (HP 90/100)"],
      ["trap-raid-1", "함정에 묶인 동안 몬스터가 다가옴 (맵 20, 2칸 거리, HP 61/110)"],
      ["trap-raid-2", "묶인 전사에게 몬스터가 닿기 직전 (HP 61/110)"],
      ["trap-raid-3", "묶인 채 기습당하며 시작된 전투: 고블린 궁수가 먼저 1회 공격 (-9 피해, HP 52/110)"]
    ],
    "shine-range": [
      ["shine-item-1-far", "소모품 · 5칸 거리: 무엇인지 알 수 없는 칙칙한 꾸러미만 보이고 빛나지 않음"],
      ["shine-item-2-fading", "소모품 · 4칸 안에 들어선 직후: 반짝임이 서서히 켜지는 중"],
      ["shine-item-3-near", "소모품 · 4칸 거리 정지: 반짝임이 다 켜짐"]
    ],
    notices: [
      ["blocked-rubble-up", "무너진 돌을 밀 때 상자 없이 잠깐 떴다 사라지는 안내 글자"],
      ["blocked-rubble-down", "아래쪽 무너진 돌을 밀 때도 전사와 돌을 가리지 않음"],
      ["blocked-gate-up", "쇠사슬 철문을 밀 때의 짧은 안내 글자"],
      ["blocked-gate-down", "아래쪽 쇠사슬 철문을 밀 때도 전사와 철문을 가리지 않음"],
      ["gate-1-locked", "중간보스 맵 입장 시 잠긴 문 짧은 안내 글자 (시드 5)"],
      ["gate-2-open", "중간보스 처치 후 문이 열렸다는 짧은 안내 글자"],
      ["notice-trace-again", "같은 보스 흔적에 다시 다가가면 힌트가 짧은 글자로 잠깐 표시됨"],
      ["death-5-nothing-left", "부서진 조각에서 버튼을 누르면 회수할 것이 없다는 짧은 안내가 나오고 사라짐"]
    ],
    pickup: [
      ["pick-prompt-1-before", "버튼을 누르기 전: 가까이 서면 반짝임 옆에 '살펴보기 (E)' 안내만 표시됨"],
      ["pick-prompt-2-after", "바로 다음 장면: 버튼을 누르면 주변 물건과 가방이 나란히 열림"],
      ["pick-near-bag", "주변 물건 칸과 가방(2×4)이 나란히 열린 화면"]
    ],
    "pickup-room": [
      ["pick-room-1-before", "자리 만들기 1: 포션이 두 줄에 걸쳐 있어 세로 4칸 검이 들어갈 자리가 없음 (꾸밈: 커서를 그려 넣음)"],
      ["pick-room-2-potion", "자리 만들기 2: 오른쪽 줄의 회복약을 왼쪽 줄로 끌어 옮김 (꾸밈: 커서를 그려 넣음)"],
      ["pick-room-3-made", "자리 만들기 3: 오른쪽 줄 4칸이 비었음 (꾸밈: 커서를 그려 넣음)"],
      ["pick-room-4-sword", "자리 만들기 4: 검을 끌어 놓을 수 있는 칸이 초록색으로 표시됨 (꾸밈: 커서를 그려 넣음)"],
      ["pick-room-5-done", "자리 만들기 5: 검이 가방에 들어감 (꾸밈: 커서를 그려 넣음)"],
      ["pick-no-fit", "배치 불가: 검을 포션이 있는 줄에 대면 빨간 칸으로 표시됨 (꾸밈: 커서를 그려 넣음)"],
      ["pick-room-1-before", "맞지 않는 곳에 놓으면 원래 자리로 돌아감 (꾸밈: 커서를 그려 넣음)", "pick-no-fit-2-back"],
      ["pick-full", "가방 가득 참(8/8): 해독제를 주우려 해도 놓을 수 있는 칸이 없음 (시드 2, 2회차, HP 50/100) (꾸밈: 커서를 그려 넣음)"]
    ],
    "pickup-putdown": [
      ["pick-putdown-1-drag", "내려놓기: 가방의 해독제를 주변 물건 칸으로 끌어 옮김 (꾸밈: 커서를 그려 넣음)"],
      ["pick-putdown-2-done", "내려놓은 해독제가 주변 물건 칸에 놓이며 다시 주울 수 있음 (꾸밈: 커서를 그려 넣음)"],
      ["pick-putdown-3-floor", "내려놓은 해독제가 전사가 서 있던 칸에서 반짝임"],
      ["pick-corpse-1-open", "시체 장비 회수: 버튼을 눌러야 떨어진 장비가 주변 물건에 나타남"],
      ["pick-corpse-2-drag", "떨어진 병사의 검을 가방으로 끌어 옮김 (꾸밈: 커서를 그려 넣음)"],
      ["pick-corpse-both-1-open", "검과 방패가 모두 남은 시체도 버튼을 눌러 주변 물건 화면을 엶"],
      ["pick-corpse-both-2-drag", "시체에서 병사의 검을 가방으로 끌어 옮김 (꾸밈: 커서를 그려 넣음)"]
    ],
    movement: [
      ["walk-1", "오른쪽으로 걷는 연속 프레임 1"],
      ["walk-2", "오른쪽으로 걷는 연속 프레임 2"],
      ["walk-3", "오른쪽으로 걷는 연속 프레임 3"],
      ["walk-4", "오른쪽으로 걷는 연속 프레임 4"]
    ],
    pathing: [
      ["chase-1", "추적형 몬스터가 아직 플레이어를 알아채지 못함 (시드 53, 2회차, 맵 11, HP 93/100)"],
      ["chase-2", "플레이어를 알아채고 '!' 표시"],
      ["chase-3", "장애물에 막혀 돌아가기 시작"],
      ["chase-4", "장애물 옆을 돌아오는 길"],
      ["chase-5", "전사 쪽으로 다가옴"],
      ["chase-6", "전사 옆에 도착해 전투 직전"]
    ],
    raid: [
      ["action-20-raid-player", "기습: 멈춰 있던 고블린 투사에게 다가가 먼저 1회 공격 (약점 적중 13 피해, HP 100/100)"],
      ["action-21-raid-monster", "기습당함: 멈춰 있던 전사에게 고블린 도적이 다가와 먼저 공격 (-7 피해, 시드 53, HP 86/100)"]
    ],
    ambush: [
      ["ambush-1", "걷는 중에 화면이 어두워지며 매복이 시작됨 (시드 4, 맵 6)"],
      ["ambush-2", "'매복!' 글자와 함께 고블린 도적이 덮쳐 옴 (HP 100/100)"],
      ["ambush-3", "횃불이 다시 켜지고 전투 자세 (HP 100/100)"],
      ["ambush-4", "매복 직후 행동을 고르는 장면 (HP 100/100)"],
      ["ambush-5", "고블린 도적의 공격 (-8 피해, HP 92/100)"]
    ],
    battle: [
      ["action-01-sword", "검 공격 (10 피해, HP 100/100)"],
      ["action-02-strong", "강공격: 공격력의 2배 (20 피해, HP 87/100)"],
      ["action-03-aim-menu", "약점 노리기 선택과 성공률 표시 (성공률 60%, HP 53/100)"],
      ["action-04-aim-hit", "약점 노리기 성공: 피해 1.3배 (15 피해, HP 53/100)"],
      ["action-05-aim-miss", "약점 노리기 실패: 빗나가 피해 없음 (HP 54/110)"],
      ["action-06-break", "약점을 정해진 횟수만큼 맞혀 브레이크 (13 피해, HP 53/100)"],
      ["action-07-broken-rest", "브레이크된 적은 행동하지 못함 (시드 2, 2회차, HP 58/110)"],
      ["action-08-broken-double-damage", "브레이크된 적에게 강공격: 약점은 항상 맞고 피해 2배 (66 피해, HP 58/110)"],
      ["action-09-double-player", "전사의 2회 행동 (HP 54/110)"],
      ["action-10-double-enemy", "적의 2회 행동 (HP 39/110)"],
      ["action-11-bash", "방패 치기: 공격력의 절반 (5 피해, HP 70/100)"],
      ["action-12-bash-reduced", "방패 치기를 한 턴에는 받는 공격 피해 절반 (-4 피해, HP 66/100)"],
      ["action-13-guard", "완전 방어: 회차당 3번 (HP 42/110)"],
      ["action-14-guard-blocked", "완전 방어로 공격 피해를 막음 (HP 42/110)"],
      ["action-15-potion-bag", "전투 중 가방을 열어 회복약 선택 (HP 34/110)"],
      ["action-16-potion-drink", "회복약을 마심 (HP 34/110)"],
      ["action-17-potion-healed", "회복약으로 HP 25 회복 (34 → 59/110)"],
      ["action-18-pass-menu", "강공격 다음 턴: 숨 고르기, 완전 방어, 가방만 선택 가능 (HP 45/110)"],
      ["action-19-pass", "숨 고르기로 턴을 넘김 (HP 45/110)"],
      ["action-20-raid-player", "전사가 먼저 시작하는 기습 공격 (약점 적중 13 피해, HP 100/100)"],
      ["action-21-raid-monster", "몬스터가 먼저 시작하는 기습 공격 (-7 피해, HP 86/100)"],
      ["battle-normal-2-aim", "일반 전투의 약점 노리기 성공률 표시 (HP 92/100)"],
      ["battle-normal-3-miss", "일반 전투에서 약점 공격이 빗나감 (HP 92/100)"],
      ["battle-normal-4-enemy-hit", "일반 전투에서 고블린 투사의 공격 (-4 피해, HP 96/100)"]
    ],
    monsters: [
      ["battle-normal-1-menu", "고블린 투사와의 전투 (HP 100/100)"],
      ["battle-normal-5-rogue", "고블린 도적과의 전투 (10 피해, HP 70/100)"],
      ["battle-normal-7-archer", "고블린 궁수의 화살 공격 (공격 24, -10 피해, HP 90/100)"]
    ],
    bosses: [
      ["battle-midboss-hobgoblin-1-menu", "홉 고블린과의 전투 시작 (HP 100/100)"],
      ["battle-midboss-hobgoblin-2-hit", "홉 고블린에게 검 공격 (10 피해, HP 100/100)"],
      ["battle-midboss-hobgoblin-3-enemy-hit", "홉 고블린의 망치 공격 (공격 34, -15 피해, HP 85/100)"],
      ["battle-midboss-rider-1-menu", "고블린 라이더와의 전투 시작 (시드 12, HP 100/100)"],
      ["battle-midboss-rider-2-bow", "고블린 라이더의 활 공격 (공격 9, -2 피해, HP 98/100)"],
      ["battle-midboss-rider-3-melee", "고블린 라이더의 근접 2회 공격 중 두 번째 (공격 28, -12 피해, HP 26/100)"],
      ["battle-finalboss-1-menu", "낙오된 고블린 검사와의 전투 시작 (HP 62/110)"],
      ["battle-finalboss-2-hit", "낙오된 고블린 검사에게 검 공격 (10 피해, HP 62/110)"],
      ["battle-finalboss-3-strong", "낙오된 고블린 검사의 불붙은 강공격 (-19 피해, HP 32/110)"],
      ["trace-hobgoblin", "홉 고블린 맵 옆의 흔적 힌트"],
      ["trace-rider", "고블린 라이더 맵 옆의 흔적 힌트"],
      ["trace-final-boss", "최종보스 맵 옆의 흔적 힌트"],
      ["notice-trace-again", "같은 흔적에 다시 다가가면 힌트가 짧은 글자로 잠깐 표시됨"],
      ["gate-1-locked", "중간보스 맵 입장 시 잠긴 문과 짧은 안내 글자 (시드 5)"],
      ["gate-2-open", "중간보스 처치 후 문이 열림"]
    ],
    poison: [
      ["poison-explore", "탐색 중 중독: 5걸음마다 HP 1 감소 (HP 45/100)"],
      ["poison-battle", "전투 중 중독: 턴이 끝날 때 2 피해 (HP 50/100)"],
      ["battle-normal-6-poison", "고블린 도적의 독 단검에 중독 (HP 52/100)"]
    ],
    chest: [
      ["chest-1-closed", "닫힌 상자 옆에 서면 버튼 안내만 표시됨"],
      ["pick-chest-bag", "버튼을 누르면 상자 안(3×4)과 가방(2×4)이 나란히 열림"],
      ["pick-room-5-done", "상자의 강철 검을 가방으로 끌어 옮긴 뒤 (꾸밈: 커서를 그려 넣음)", "chest-2-open-taken"],
      ["chest-3-empty", "비운 상자는 열린 채 남으며, 물건을 맡길 수 있어 안내가 표시됨"],
      ["chest-4-open-shield-left", "넣지 않은 철 방패가 열린 상자에 남음 (시드 5, 맵 12)"],
      ["chest-5-open-sword-left", "넣지 않은 검이 열린 상자에 남음"],
      ["pick-store-1-drag", "상자에 맡기기: 가방의 회복약을 상자 칸(3×4)으로 끌어 옮김 (꾸밈: 커서를 그려 넣음)"],
      ["pick-store-2-done", "상자에 맡긴 회복약은 이 회차 동안 상자에 남음 (꾸밈: 커서를 그려 넣음)"],
      ["upper-chest-1-closed", "1.5층(맵 6)의 닫힌 상자와 버튼 안내"],
      ["upper-chest-2-open", "1.5층 상자를 열면 상자 안(3×4)과 가방이 나란히 열림"]
    ],
    glint: [
      ["glint-1-before", "반짝임 옆에 서면 버튼 안내만 뜨며 자동으로 줍지 않음"],
      ["glint-2a-drag", "회복약을 가방 칸으로 끌어 옮기는 중 (꾸밈: 커서를 그려 넣음)"],
      ["glint-2-picked", "끌어 놓은 뒤 가방에 들어감 (꾸밈: 커서를 그려 넣음)"],
      ["glint-3-bag-full", "가방이 가득 차면 주우려는 해독제는 그 자리에 남음 (시드 2, 2회차, HP 50/100) (꾸밈: 커서를 그려 넣음)"]
    ],
    drops: [
      ["drop-1-battle", "승리 뒤 전리품이 바닥에 떨어졌다고 알림(자동으로 줍지 않음, HP 62/100)"],
      ["drop-2-explore", "탐색으로 돌아오면 싸운 칸에 전리품이 반짝이고 버튼 안내가 뜸"],
      ["drop-3-near", "버튼을 누르면 전리품이 주변 물건에 나타남"]
    ],
    bag: [
      ["bag-1-start", "시작 가방: 회복약 2개와 해독제 1개"],
      ["bag-2-found-sword", "얻은 녹슨 장검(+2) 선택(착용 장비와 비교 표시)"],
      ["bag-3-worn-sword", "녹슨 장검을 착용한 뒤(벗은 낡은 검이 그 칸에 들어감)"],
      ["bag-4-found-shield", "얻은 철 방패(+1) 선택(착용 장비와 비교 표시)"],
      ["bag-5-worn-shield", "철 방패를 착용한 뒤"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택 (HP 34/110)"]
    ],
    gear: [
      ["bag-2-found-sword", "얻은 녹슨 장검 (+2)"],
      ["bag-3-worn-sword", "착용한 녹슨 장검 (+2)"],
      ["bag-4-found-shield", "얻은 철 방패 (+1)"],
      ["bag-5-worn-shield", "착용한 철 방패 (+1)"],
      ["death-2-sword-intact", "다음 회차: 검은 그대로, 나무 방패는 조각"],
      ["relic", "중간보스 처치 보상: 성장과 바람의 깃털 (HP 53/110)"]
    ],
    potion: [
      ["potion-25-1-before", "회복약 사용 전: HP 35/110"],
      ["potion-25-2-after", "회복약 하나로 HP 25 회복: 35 → 60/110"],
      ["bag-1-start", "회복약 2개와 해독제 1개로 시작"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택 (HP 34/110)"],
      ["action-16-potion-drink", "회복약을 마시는 장면 (HP 34/110)"],
      ["action-17-potion-healed", "전투 중 회복약으로 HP 25 회복 (34 → 59/110)", "potion-action-17"]
    ],
    death: [
      ["death-1-screen", "사망 화면: 재시작 버튼만 표시"],
      ["death-2-sword-intact", "다음 회차: 검은 그대로, 나무 방패는 조각으로 떨어져 있음"],
      ["death-3-sword-recovered", "시체에서 검을 끌어 가방에 넣음 (꾸밈: 커서를 그려 넣음)"],
      ["death-4-both-broken", "시작 장비로 사망해 검과 방패가 모두 조각"],
      ["death-5-nothing-left", "버튼을 누르면 회수할 것이 없다는 짧은 안내가 나오고 사라짐"],
      ["death-6-both-intact", "검과 방패가 모두 그대로 바닥에 떨어져 있음"],
      ["death-7-both-recovered", "검을 가방에 넣어 착용하고, 벗은 검을 내려놓은 자리에 방패도 넣음 (꾸밈: 커서를 그려 넣음)"]
    ],
    clear: [
      ["clear", "최종보스 낙오된 고블린 검사를 처치한 클리어 화면 (시드 9)"]
    ],
    difficulty: [
      ["damage-hobgoblin", "홉 고블린(공격 34)의 공격: 방어 5와 방패로 15 피해 (HP 85/100)"],
      ["damage-rider-melee", "고블린 라이더 근접(공격 28): 방어 5와 방패로 12 피해씩 2회 공격 (시드 5, 2회차, 첫 타격 직후 HP 41/100)"],
      ["damage-rider-bow", "고블린 라이더 활(공격 9): 방어 5와 방패로 2 피해 (시드 5, 2회차, HP 53/100)"],
      ["damage-archer", "고블린 궁수의 화살(공격 24): 방어 5와 방패로 10 피해 (HP 80/100)"]
    ]
  };

  var sceneVideos = {
    "map-numbers": [
      { file: "clip-restart-number", duration: "19.33초", caption: "맵 12의 번호를 보고 몬스터에게 사망한 뒤 재시작하면 지도의 같은 칸(가로 2번째, 세로 3번째)이 맵 19로 바뀜(시드 49, 편집 없이 한 번에 이어짐)" }
    ],
    floor15: [
      { file: "clip-stairs", duration: "16.60초", caption: "맵 10 계단을 올라 ㄷ자 1.5층을 끝까지 돈 뒤 내려와 안마당을 지남(오르면 위가 보이고 1층은 어두워지며 내려오면 되돌아감)" },
      { file: "clip-bridge", duration: "12.40초", caption: "맵 18 계단을 올라 폭 2칸 다리를 건너 반대쪽 발판까지 갔다가 되돌아와 내려옴" },
      { file: "clip-below", duration: "10.20초", caption: "맵 18의 1층에서 다리 아래와 두 발판 아래를 지나가며 위쪽이 흐려져 전사가 보임 (시드 90)" },
      { file: "clip-upper-battle", duration: "6.60초", caption: "맵 14의 1.5층에서 고블린 궁수에게 닿아 전투가 이어짐 (시드 7)" }
    ],
    traps: [
      { file: "clip-trap", duration: "10.40초", caption: "맵 13에서 함정을 밟아 피해 10을 받고 3초 동안 묶였다가 풀린 뒤 다시 걸음" },
      { file: "clip-trap-raid", duration: "10.20초", caption: "맵 20에서 함정에 묶인 동안 몬스터가 다가와 기습하고, 전투가 되어 전사가 반격함" }
    ],
    "shine-range": [
      { file: "clip-shine", duration: "12.73초", caption: "맵 13: 멀리서 다가가면 소모품이 4칸 이내에서 반짝이기 시작하고, 멀어지면 꺼지고, 돌아오면 다시 켜짐" }
    ],
    pickup: [
      { file: "clip-pick-glint", duration: "6.47초", caption: "반짝임에 다가가 버튼을 누르고 물건을 가방 칸으로 끌어 넣고 닫음 (꾸밈: 커서를 그려 넣음)" }
    ],
    "pickup-room": [
      { file: "clip-chest-room", duration: "8.67초", caption: "맵 6의 1.5층 상자를 열고 회복약을 옮겨 자리를 만든 뒤 검을 끌어 넣음 (시드 6, 2회차) (꾸밈: 커서를 그려 넣음)" }
    ],
    movement: [
      { file: "clip-walk", duration: "26.13초", caption: "시작 맵에서 맵 19, 10, 16, 4, 18, 13을 차례로 지나며 카메라가 전사를 따라가고 스테이지 지도가 채워짐" }
    ],
    pathing: [
      { file: "clip-chase", duration: "16.13초", caption: "추적형 몬스터가 장애물을 돌아 다가와 기습하고, 전투에서 전사가 검으로 반격함 (시드 53, 2회차, 맵 11)" }
    ],
    raid: [
      { file: "clip-raid-player", duration: "7.33초", caption: "멈춰 있던 몬스터에게 다가가 전사가 먼저 기습하고 이어서 검 공격" },
      { file: "clip-raid-monster", duration: "9.53초", caption: "멈춰 서 있던 전사에게 몬스터가 다가와 기습하고 전사가 반격함 (시드 21, 맵 4)" }
    ],
    ambush: [
      { file: "clip-ambush", duration: "7.40초", caption: "걷다가 매복한 몬스터를 만나 전투가 시작됨" }
    ],
    battle: [
      { file: "clip-battle", duration: "16.00초", caption: "고블린 투사와의 전투 시작부터 승리와 전리품이 바닥에 떨어지는 것까지(검 공격·강공격·투사 공격)" }
    ],
    bosses: [
      { file: "clip-battle-finalboss", duration: "28.80초", caption: "최종보스 낙오된 고블린 검사와의 전투 앞부분(전사의 검 공격과 보스의 공격·불붙은 강공격)" }
    ]
  };

  var topbar = document.querySelector(".topbar");
  var pageTitleEl = document.getElementById("page-title");
  var versionLabelEl = document.getElementById("version-label");
  var select = document.getElementById("version-select");
  var langPicker = document.getElementById("lang-picker");
  var langButton = document.getElementById("lang-button");
  var langMenu = document.getElementById("lang-menu");
  var menu = document.getElementById("category-menu");
  var latestPanel = document.getElementById("latest-panel");
  var alternate = document.getElementById("alternate-panel");
  var banner = document.getElementById("old-banner");
  var bannerText = document.getElementById("old-banner-text");
  var latestButton = document.getElementById("latest-button");

  var archiveCache = {};
  var highlightedCategory = null;
  var programmaticScroll = false;
  var programmaticEndTimer = null;
  var programmaticMaxTimer = null;

  function loadSavedLang() {
    try {
      var saved = window.localStorage.getItem("mgl-review-lang");
      return saved === "en" ? "en" : "ko";
    } catch (e) {
      return "ko";
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem("mgl-review-lang", lang);
    } catch (e) {}
  }

  var currentLang = loadSavedLang();
  var koSnapshots = {};

  function snapshotKoreanPanel() {
    koSnapshots.title = document.title;
    koSnapshots.pageTitle = pageTitleEl ? pageTitleEl.textContent : "";
    koSnapshots.versionLabel = versionLabelEl ? versionLabelEl.textContent : "";
    koSnapshots.versionAria = select.getAttribute("aria-label") || "";
    koSnapshots.categoryAria = menu.getAttribute("aria-label") || "";
    koSnapshots.oldBannerText = bannerText ? bannerText.textContent : "";
    koSnapshots.latestButton = latestButton ? latestButton.textContent : "";
    koSnapshots.sections = {};

    // Ensure static figures with data-photo-id also carry their Korean caption snapshot
    latestPanel.querySelectorAll("figure[data-photo-id]").forEach(function (fig) {
      if (!fig.hasAttribute("data-ko-caption")) {
        var p = fig.querySelector("figcaption p");
        fig.setAttribute("data-ko-caption", p ? p.textContent : "");
      }
    });

    latestPanel.querySelectorAll("section[id]").forEach(function (sec) {
      var id = sec.id;
      var h2 = sec.querySelector("h2");
      var leads = Array.from(sec.querySelectorAll(":scope > p.lead")).map(function (p) { return p.textContent; });
      var h3s = Array.from(sec.querySelectorAll(":scope > h3")).map(function (h) { return h.textContent; });
      var cards = Array.from(sec.querySelectorAll(".info-grid article")).map(function (art) {
        return Array.from(art.children).map(function (ch) { return ch.textContent; });
      });
      var tableHead = Array.from(sec.querySelectorAll("thead th")).map(function (th) { return th.textContent; });
      var tableRows = Array.from(sec.querySelectorAll("tbody tr")).map(function (tr) {
        return Array.from(tr.querySelectorAll("td")).map(function (td) { return td.textContent; });
      });
      var metrics = Array.from(sec.querySelectorAll(".metric-grid article")).map(function (art) {
        return Array.from(art.children).map(function (ch) { return ch.textContent; });
      });
      var bullets = Array.from(sec.querySelectorAll(".patch-list li")).map(function (li) { return li.textContent; });
      var rooms = Array.from(sec.querySelectorAll(".room-grid figure")).map(function (fig) {
        var img = fig.querySelector("img");
        var h3 = fig.querySelector("figcaption h3");
        var p = fig.querySelector("figcaption p");
        return [h3 ? h3.textContent : "", p ? p.textContent : "", img ? img.alt : ""];
      });
      var pairs = Array.from(sec.querySelectorAll(".compare-pair")).map(function (pair) {
        var figs = pair.querySelectorAll("figure");
        return [
          figs[0] && figs[0].querySelector("p") ? figs[0].querySelector("p").textContent : "",
          figs[0] && figs[0].querySelector("img") ? figs[0].querySelector("img").alt : "",
          figs[1] && figs[1].querySelector("p") ? figs[1].querySelector("p").textContent : "",
          figs[1] && figs[1].querySelector("img") ? figs[1].querySelector("img").alt : ""
        ];
      });
      koSnapshots.sections[id] = {
        h2: h2 ? h2.textContent : "",
        leads: leads,
        h3s: h3s,
        cards: cards,
        tableHead: tableHead,
        tableRows: tableRows,
        metrics: metrics,
        bullets: bullets,
        rooms: rooms,
        pairs: pairs
      };
    });
  }

  function applyLatestLanguage() {
    var useEn = currentLang === "en" && EN;
    document.documentElement.lang = useEn ? "en" : "ko";
    document.title = useEn ? EN.title : koSnapshots.title;
    if (pageTitleEl) pageTitleEl.textContent = useEn ? EN.pageTitle : koSnapshots.pageTitle;
    if (versionLabelEl) versionLabelEl.textContent = useEn ? EN.versionLabel : koSnapshots.versionLabel;
    select.setAttribute("aria-label", useEn ? EN.versionAria : koSnapshots.versionAria);
    menu.setAttribute("aria-label", useEn ? EN.categoryAria : koSnapshots.categoryAria);
    if (bannerText) bannerText.textContent = useEn ? EN.oldBannerText : koSnapshots.oldBannerText;
    if (latestButton) latestButton.textContent = useEn ? EN.latestButton : koSnapshots.latestButton;

    if (langMenu) {
      langMenu.querySelectorAll("button[data-lang]").forEach(function (btn) {
        btn.setAttribute("aria-checked", String(btn.getAttribute("data-lang") === currentLang));
      });
    }

    latestPanel.querySelectorAll("section[id]").forEach(function (sec) {
      var rawId = sec.id.startsWith("current-") ? sec.id.slice(8) : sec.id;
      var data = useEn ? (EN.sections[rawId] || null) : koSnapshots.sections[rawId];
      if (!data) return;
      var h2 = sec.querySelector("h2");
      if (h2 && data.h2) h2.textContent = data.h2;

      if (data.leads && data.leads.length) {
        sec.querySelectorAll(":scope > p.lead").forEach(function (p, i) {
          if (data.leads[i] !== undefined) p.textContent = data.leads[i];
        });
      }
      if (data.h3s && data.h3s.length) {
        sec.querySelectorAll(":scope > h3").forEach(function (h, i) {
          if (data.h3s[i] !== undefined) h.textContent = data.h3s[i];
        });
      }
      if (data.cards && data.cards.length) {
        sec.querySelectorAll(".info-grid article").forEach(function (art, i) {
          var row = data.cards[i];
          if (!row) return;
          Array.from(art.children).forEach(function (ch, j) {
            if (row[j] !== undefined) ch.textContent = row[j];
          });
        });
      }
      if (data.tableHead && data.tableHead.length) {
        sec.querySelectorAll("thead th").forEach(function (th, i) {
          if (data.tableHead[i] !== undefined) th.textContent = data.tableHead[i];
        });
      }
      if (data.tableRows && data.tableRows.length) {
        sec.querySelectorAll("tbody tr").forEach(function (tr, i) {
          var row = data.tableRows[i];
          if (!row) return;
          tr.querySelectorAll("td").forEach(function (td, j) {
            if (row[j] !== undefined) td.textContent = row[j];
          });
        });
      }
      if (data.metrics && data.metrics.length) {
        sec.querySelectorAll(".metric-grid article").forEach(function (art, i) {
          var row = data.metrics[i];
          if (!row) return;
          Array.from(art.children).forEach(function (ch, j) {
            if (row[j] !== undefined) ch.textContent = row[j];
          });
        });
      }
      if (data.bullets && data.bullets.length) {
        sec.querySelectorAll(".patch-list li").forEach(function (li, i) {
          if (data.bullets[i] !== undefined) li.textContent = data.bullets[i];
        });
      }
      if (data.rooms && data.rooms.length) {
        sec.querySelectorAll(".room-grid figure").forEach(function (fig, i) {
          var row = data.rooms[i];
          if (!row) return;
          var h3 = fig.querySelector("figcaption h3");
          var p = fig.querySelector("figcaption p");
          var img = fig.querySelector("img");
          if (h3) h3.textContent = row[0];
          if (p) p.textContent = row[1];
          if (img) img.alt = row[2];
        });
      }
      if (data.pairs && data.pairs.length) {
        sec.querySelectorAll(".compare-pair").forEach(function (pair, i) {
          var row = data.pairs[i];
          if (!row) return;
          var figs = pair.querySelectorAll("figure");
          if (figs[0]) {
            var p0 = figs[0].querySelector("p");
            var i0 = figs[0].querySelector("img");
            if (p0) p0.textContent = row[0];
            if (i0) i0.alt = row[1];
          }
          if (figs[1]) {
            var p1 = figs[1].querySelector("p");
            var i1 = figs[1].querySelector("img");
            if (p1) p1.textContent = row[2];
            if (i1) i1.alt = row[3];
          }
        });
      }
    });

    // Update gallery captions, static zoom captions, alts, and video badges
    latestPanel.querySelectorAll("figure[data-photo-id]").forEach(function (fig) {
      var id = fig.getAttribute("data-photo-id");
      var koText = fig.getAttribute("data-ko-caption") || "";
      var text = useEn && EN.captions[id] ? EN.captions[id] : koText;
      var img = fig.querySelector("img");
      var p = fig.querySelector("figcaption p");
      if (img) img.alt = text;
      if (p) p.textContent = text;
    });

    latestPanel.querySelectorAll("figure[data-video-id]").forEach(function (fig) {
      var id = fig.getAttribute("data-video-id");
      var koCap = fig.getAttribute("data-ko-caption") || "";
      var koDur = fig.getAttribute("data-ko-duration") || "";
      var enVid = useEn && EN.videos[id] ? EN.videos[id] : null;
      var cap = enVid ? enVid.caption : koCap;
      var dur = enVid ? enVid.duration : koDur;
      var prefix = useEn ? EN.videoBadgePrefix : "영상 · ";
      var badge = fig.querySelector(".video-badge");
      var p = fig.querySelector("figcaption p");
      var vid = fig.querySelector("video");
      var img = fig.querySelector("img");
      if (badge) badge.textContent = prefix + dur;
      if (p) p.textContent = cap;
      if (vid) vid.setAttribute("aria-label", cap);
      if (img) img.alt = cap;
    });
  }

  function createPhotoFigure(capture) {
    var fileId = capture[0];
    var captionText = capture[1];
    var capKey = capture[2] || fileId;
    var figure = document.createElement("figure");
    figure.setAttribute("data-photo-id", capKey);
    figure.setAttribute("data-ko-caption", captionText);
    var image = document.createElement("img");
    image.alt = captionText;
    image.loading = "lazy";
    image.decoding = "async";
    image.fetchPriority = "low";
    var imgFolder = v082Images[fileId] ? "v0.8.2" : "v0.8.1";
    var imgUrl = "images/" + imgFolder + "/" + fileId + ".webp";
    if ("IntersectionObserver" in window) {
      image.dataset.lazySrc = imgUrl;
    } else {
      image.src = imgUrl;
    }
    figure.appendChild(image);
    var figcaption = document.createElement("figcaption");
    var description = document.createElement("p");
    description.textContent = captionText;
    figcaption.appendChild(description);
    figure.appendChild(figcaption);
    return figure;
  }

  function createVideoFigure(clip) {
    var figure = document.createElement("figure");
    figure.className = "video-figure";
    figure.setAttribute("data-video-id", clip.file);
    figure.setAttribute("data-ko-caption", clip.caption);
    figure.setAttribute("data-ko-duration", clip.duration);

    var isNewVid = Boolean(v082Videos[clip.file]);
    var vidFolder = isNewVid ? "v0.8.2" : "v0.8.1";
    var vidVer = isNewVid ? videoAssetVersion : v081VideoVersion;
    var mp4Url = "videos/" + vidFolder + "/" + clip.file + ".mp4?v=" + vidVer;
    var webpUrl = "videos/" + vidFolder + "/" + clip.file + ".webp?v=" + vidVer;

    var video = document.createElement("video");
    video.controls = true;
    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.preload = "none";
    video.poster = "videos/" + vidFolder + "/" + clip.file + "-poster.webp?v=" + vidVer;
    video.setAttribute("aria-label", clip.caption);
    video.dataset.mp4Src = mp4Url;
    video.dataset.webpSrc = webpUrl;

    if (typeof video.canPlayType === "function" && video.canPlayType("video/mp4") === "") {
      figure.appendChild(createFallbackImg(webpUrl, clip.caption));
    } else {
      figure.appendChild(video);
    }

    var figcaption = document.createElement("figcaption");
    var badge = document.createElement("span");
    badge.className = "video-badge";
    badge.textContent = "영상 · " + clip.duration;
    figcaption.appendChild(badge);
    var description = document.createElement("p");
    description.textContent = clip.caption;
    figcaption.appendChild(description);
    figure.appendChild(figcaption);
    return figure;
  }

  function createFallbackImg(webpUrl, altText) {
    var img = document.createElement("img");
    img.src = webpUrl;
    img.alt = altText || "";
    img.loading = "lazy";
    img.decoding = "async";
    return img;
  }

  function isVideoFullyBuffered(v) {
    if (!v.duration || !isFinite(v.duration) || v.readyState < 4 || !v.buffered || !v.buffered.length) return false;
    return v.buffered.end(v.buffered.length - 1) >= v.duration - 0.25;
  }

  function swapVideoToFallback(v) {
    if (v.dataset.detaching === "1" || !v.querySelector("source")) return;
    var webpUrl = v.dataset.webpSrc || "";
    if (webpUrl && v.parentNode) {
      v.parentNode.replaceChild(createFallbackImg(webpUrl, v.getAttribute("aria-label") || ""), v);
    }
  }

  function attachAndPlayVideo(v) {
    var mp4Src = v.dataset.mp4Src;
    if (!mp4Src) return;
    v.dataset.wantPlay = "1";
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    if (!v.querySelector("source")) {
      delete v.dataset.detaching;
      var src = document.createElement("source");
      src.src = mp4Src;
      src.type = "video/mp4";
      src.addEventListener("error", function () {
        if (v.dataset.detaching === "1" || !v.contains(src)) return;
        swapVideoToFallback(v);
      }, { once: true });
      v.appendChild(src);
      v.preload = "auto";
      try { v.load(); } catch (e) {}
    }
    var p = v.play();
    if (p && typeof p.catch === "function") p.catch(function () {});
  }

  var attachQueue = [];
  var attachBusy = false;
  var attachTimer = null;
  var attachingVideo = null;
  var finishCurrentAttach = null;

  function removeFromAttachQueue(v) {
    var idx = attachQueue.indexOf(v);
    if (idx !== -1) attachQueue.splice(idx, 1);
  }

  function flushAttachQueue() {
    if (attachBusy || !attachQueue.length) return;
    var v = attachQueue.shift();
    if (!v || v.dataset.wantPlay !== "1") {
      flushAttachQueue();
      return;
    }
    if (v.querySelector("source")) {
      attachAndPlayVideo(v);
      flushAttachQueue();
      return;
    }
    attachBusy = true;
    attachingVideo = v;
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      if (attachTimer) {
        window.clearTimeout(attachTimer);
        attachTimer = null;
      }
      attachingVideo = null;
      finishCurrentAttach = null;
      attachBusy = false;
      flushAttachQueue();
    };
    finishCurrentAttach = finish;
    v.addEventListener("loadeddata", finish, { once: true });
    v.addEventListener("error", finish, { once: true });
    attachTimer = window.setTimeout(finish, 350);
    attachAndPlayVideo(v);
  }

  function enqueueVideoPlay(v) {
    v.dataset.wantPlay = "1";
    if (v.querySelector("source")) {
      attachAndPlayVideo(v);
      return;
    }
    if (attachQueue.indexOf(v) === -1) attachQueue.push(v);
    flushAttachQueue();
  }

  function detachVideo(v) {
    delete v.dataset.wantPlay;
    removeFromAttachQueue(v);
    v.pause();
    var wasAttaching = v === attachingVideo;
    if (v.querySelector("source") || v.getAttribute("src")) {
      if (!(isVideoFullyBuffered(v) && v.networkState !== 2)) {
        v.dataset.detaching = "1";
        v.querySelectorAll("source").forEach(function (s) { s.remove(); });
        v.removeAttribute("src");
        v.preload = "none";
        try { v.load(); } catch (e) {}
      }
    }
    if (wasAttaching && finishCurrentAttach) finishCurrentAttach();
  }

  var videoObservers = { latest: null, archive: null };
  function setupVideoPlayback(container, key) {
    var videos = container.querySelectorAll("video");
    if (videoObservers[key]) {
      videoObservers[key].disconnect();
      videoObservers[key] = null;
    }
    if (!videos.length) return;
    videos.forEach(function (v) {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      var fbImg = v.querySelector("img");
      if (fbImg) {
        if (!v.dataset.webpSrc && fbImg.getAttribute("src")) v.dataset.webpSrc = fbImg.getAttribute("src");
        fbImg.remove();
      }
      var srcEl = v.querySelector("source");
      if (!v.dataset.mp4Src) {
        v.dataset.mp4Src = (srcEl && srcEl.getAttribute("src")) || v.getAttribute("src") || "";
      }
      if (v.dataset.webpSrc && typeof v.canPlayType === "function" && v.canPlayType("video/mp4") === "") {
        if (v.parentNode) v.parentNode.replaceChild(createFallbackImg(v.dataset.webpSrc, v.getAttribute("aria-label") || ""), v);
        return;
      }
      if (!v._videoListenersBound) {
        v._videoListenersBound = true;
        v.addEventListener("error", function () { swapVideoToFallback(v); });
        v.addEventListener("canplay", function () {
          if (v.dataset.wantPlay === "1" && v.paused && v.dataset.detaching !== "1") {
            v.muted = true;
            var p = v.play();
            if (p && typeof p.catch === "function") p.catch(function () {});
          }
        });
      }
      if (srcEl || v.getAttribute("src")) {
        detachVideo(v);
      } else {
        v.preload = "none";
      }
    });
    var activeVideos = container.querySelectorAll("video");
    if (!activeVideos.length) return;
    if (!("IntersectionObserver" in window)) {
      activeVideos.forEach(function (v) { attachAndPlayVideo(v); });
      return;
    }
    videoObservers[key] = new IntersectionObserver(function (entries) {
      var entering = [];
      entries.forEach(function (entry) {
        var v = entry.target;
        if (entry.isIntersecting && !container.hidden) {
          entering.push(entry);
        } else {
          detachVideo(v);
        }
      });
      if (entering.length > 1) {
        var mid = window.innerHeight / 2;
        entering.sort(function (a, b) {
          var da = Math.abs(a.boundingClientRect.top + a.boundingClientRect.height / 2 - mid);
          var db = Math.abs(b.boundingClientRect.top + b.boundingClientRect.height / 2 - mid);
          return da - db;
        });
      }
      entering.forEach(function (entry) {
        enqueueVideoPlay(entry.target);
      });
    }, { threshold: 0.15 });
    activeVideos.forEach(function (v) { videoObservers[key].observe(v); });
  }

  function pausePanelVideos(container) {
    container.querySelectorAll("video").forEach(function (v) { detachVideo(v); });
  }

  var lazyImgObservers = { latest: null, archive: null };
  function setupLazyImages(container, key) {
    if (lazyImgObservers[key]) {
      lazyImgObservers[key].disconnect();
      lazyImgObservers[key] = null;
    }
    var imgs = container.querySelectorAll("img[data-lazy-src]");
    if (!imgs.length) return;
    if (!("IntersectionObserver" in window)) {
      imgs.forEach(function (img) {
        img.src = img.dataset.lazySrc;
        delete img.dataset.lazySrc;
      });
      return;
    }
    lazyImgObservers[key] = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting || container.hidden) return;
        var img = entry.target;
        if (img.dataset.lazySrc) {
          img.src = img.dataset.lazySrc;
          delete img.dataset.lazySrc;
        }
        obs.unobserve(img);
      });
    }, { rootMargin: "250px 0px" });
    imgs.forEach(function (img) { lazyImgObservers[key].observe(img); });
  }

  function renderSceneGalleries() {
    latestPanel.querySelectorAll(".scene-gallery[data-scene]").forEach(function (gallery) {
      var category = gallery.getAttribute("data-scene");
      var videos = sceneVideos[category] || [];
      var captures = sceneCaptures[category] || [];
      if (videos.length === 0 && captures.length === 0) return;

      var grid = document.createElement("div");
      grid.className = "photo-grid";
      videos.forEach(function (clip) { grid.appendChild(createVideoFigure(clip)); });
      captures.forEach(function (capture) { grid.appendChild(createPhotoFigure(capture)); });
      gallery.replaceChildren(grid);
    });
    setupLazyImages(latestPanel, "latest");
    setupVideoPlayback(latestPanel, "latest");
  }

  latestPanel.querySelectorAll("#rooms img").forEach(function (image) {
    image.loading = "lazy";
    image.decoding = "async";
    image.fetchPriority = "low";
  });

  function groupsFor(version) {
    var table = currentLang === "en" && EN ? EN.menus : koMenus;
    if (table[version]) return table[version];
    return currentLang === "en" && EN
      ? [["Overview", [["overview", "Overview"]]], ["Updates", [["updates", "Updates"]]]]
      : [["개요", [["overview", "개요"]]], ["업데이트", [["updates", "업데이트"]]]];
  }

  function firstCategory(version) {
    return groupsFor(version)[0][1][0][0];
  }

  function closeAllMenus(except) {
    menu.querySelectorAll("details[open]").forEach(function (details) {
      if (details !== except) details.open = false;
    });
  }

  function clearMenuHighlight() {
    highlightedCategory = null;
    menu.querySelectorAll("details.active-group").forEach(function (d) {
      d.classList.remove("active-group");
    });
    menu.querySelectorAll("a.active, a[aria-current]").forEach(function (a) {
      a.classList.remove("active");
      a.removeAttribute("aria-current");
    });
  }

  function applyMenuHighlight(category) {
    clearMenuHighlight();
    if (!category) return;
    highlightedCategory = category;
    var link = menu.querySelector('a[href$="/' + category + '"]');
    if (!link) return;
    link.classList.add("active");
    link.setAttribute("aria-current", "location");
    var group = link.closest("details.menu-group");
    if (group) group.classList.add("active-group");
  }

  function setMenu(version, highlightCat) {
    menu.innerHTML = groupsFor(version).map(function (group) {
      var isActive = Boolean(highlightCat) && group[1].some(function (item) { return item[0] === highlightCat; });
      var links = group[1].map(function (item) {
        var active = Boolean(highlightCat) && item[0] === highlightCat ? ' class="active"' : "";
        var current = Boolean(highlightCat) && item[0] === highlightCat ? ' aria-current="location"' : "";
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
        content.querySelectorAll("video").forEach(function (v) {
          var s = v.querySelector("source");
          if (s && !v.dataset.mp4Src) v.dataset.mp4Src = s.getAttribute("src") || "";
          if (s) s.remove();
          var img = v.querySelector("img");
          if (img && !v.dataset.webpSrc) v.dataset.webpSrc = img.getAttribute("src") || "";
          if (img) img.remove();
          v.preload = "none";
        });
        if ("IntersectionObserver" in window) {
          content.querySelectorAll("img[src]").forEach(function (img) {
            img.dataset.lazySrc = img.getAttribute("src") || "";
            img.removeAttribute("src");
            img.loading = "lazy";
            img.decoding = "async";
            img.fetchPriority = "low";
          });
        }
        normalizeArchive(content);
        return content;
      });
    }
    return archiveCache[version].then(function (content) { return content.cloneNode(true); });
  }

  function updateArchiveLangNote() {
    var existing = alternate.querySelector(".lang-archive-note");
    var needsNote = !alternate.hidden && currentLang === "en" && EN && Boolean(archiveFiles[select.value]);
    if (needsNote && !existing) {
      var note = document.createElement("p");
      note.className = "lang-archive-note";
      note.textContent = EN.archiveKoreanOnly;
      alternate.insertBefore(note, alternate.firstChild);
    } else if (!needsNote && existing) {
      existing.remove();
    }
  }

  function getStickyOffset() {
    var topH = topbar ? topbar.offsetHeight : 78;
    var banH = banner.hidden ? 0 : banner.offsetHeight;
    var menuH = menu ? menu.offsetHeight : 0;
    return Math.ceil(topH + banH + menuH);
  }

  function endProgrammaticScroll() {
    programmaticScroll = false;
    if (programmaticEndTimer) {
      window.clearTimeout(programmaticEndTimer);
      programmaticEndTimer = null;
    }
    if (programmaticMaxTimer) {
      window.clearTimeout(programmaticMaxTimer);
      programmaticMaxTimer = null;
    }
  }

  function touchProgrammaticIdle(idleMs) {
    if (programmaticEndTimer) window.clearTimeout(programmaticEndTimer);
    programmaticEndTimer = window.setTimeout(endProgrammaticScroll, idleMs || 350);
  }

  function beginProgrammaticScroll(instant) {
    endProgrammaticScroll();
    programmaticScroll = true;
    // Idle debounce extends automatically while long smooth-scroll events keep firing,
    // while a hard cap ensures programmatic mode always settles even if scrollend never fires.
    touchProgrammaticIdle(instant ? 400 : 600);
    programmaticMaxTimer = window.setTimeout(endProgrammaticScroll, instant ? 900 : 4500);
  }

  function scrollToSection(container, category, instant) {
    var currentVersion = select.value || latest;
    beginProgrammaticScroll(instant);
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
    pausePanelVideos(latestPanel);
    setLatestSectionsHidden(true);
    latestPanel.hidden = true;
    alternate.hidden = false;
    alternate.replaceChildren();

    if (archiveFiles[version]) {
      loadArchive(version).then(function (content) {
        if (select.value !== version || parseHash().version !== version) return;
        alternate.replaceChildren(content);
        updateArchiveLangNote();
        setupLazyImages(alternate, "archive");
        setupVideoPlayback(alternate, "archive");
        scrollToSection(alternate, category, true);
      }).catch(function (error) {
        if (select.value !== version || parseHash().version !== version) return;
        var message = document.createElement("p");
        message.className = "archive-error";
        message.textContent = currentLang === "en" && EN ? EN.archiveError : "이전 버전을 불러오지 못했습니다.";
        alternate.replaceChildren(message);
        console.error(error);
      });
      return;
    }

    var useEn = currentLang === "en" && EN;
    var summaryText = useEn ? (EN.summaries[version] || "Archived version summary.") : (koSummaries[version] || "이전 버전 요약");
    var headingText = version + (useEn ? EN.summaryHeadingSuffix : " 요약");
    var noPhotoText = useEn ? EN.noPhotos : "사진 없음. 이 버전은 사진이 제공되지 않았습니다.";
    var updatesTitle = useEn ? EN.updatesHeading : "업데이트";
    var updatesLead = useEn ? EN.updatesSummaryLead : "이 버전의 주요 변경 사항입니다.";
    alternate.innerHTML =
      '<section id="overview" class="alternate"><h2>' + headingText + '</h2><p class="lead">' +
      summaryText +
      '</p><p class="no-photos">' + noPhotoText + '</p></section>' +
      '<section id="updates" class="alternate"><h2>' + updatesTitle + '</h2><p>' + updatesLead + '</p></section>';
    scrollToSection(alternate, category, true);
  }

  function showLatest(category) {
    pausePanelVideos(alternate);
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

  var pendingMenuHighlight = null;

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

    highlightedCategory = pendingMenuHighlight;
    pendingMenuHighlight = null;
    setMenu(version, highlightedCategory);

    if (version === latest) showLatest(category);
    else showArchive(version, category);
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  }

  function closeLangMenu() {
    if (!langMenu || !langButton) return;
    langMenu.hidden = true;
    langButton.setAttribute("aria-expanded", "false");
  }

  function handleUserScroll(explicitInput) {
    if (explicitInput) {
      endProgrammaticScroll();
    } else if (programmaticScroll) {
      // Keep programmatic guard alive while long smooth-scroll frames are still arriving
      touchProgrammaticIdle(350);
      return;
    }
    clearMenuHighlight();
    closeAllMenus();
    closeLangMenu();
    if (document.activeElement && menu.contains(document.activeElement)) {
      document.activeElement.blur();
    }
  }

  window.addEventListener("wheel", function () { handleUserScroll(true); }, { passive: true });
  window.addEventListener("touchmove", function () { handleUserScroll(true); }, { passive: true });
  window.addEventListener("scroll", function () { handleUserScroll(false); }, { passive: true });
  window.addEventListener("scrollend", function () {
    if (programmaticScroll) touchProgrammaticIdle(80);
  });
  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeAllMenus();
      closeLangMenu();
      return;
    }
    var tag = event.target && event.target.tagName;
    if (tag === "SELECT" || tag === "INPUT" || tag === "TEXTAREA") return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "PageDown" || event.key === "PageUp" || event.key === "Home" || event.key === "End" || event.key === " ") {
      handleUserScroll(true);
    }
  });

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && menu.querySelector("details[open]")) {
      clearMenuHighlight();
    }
  });

  function positionMenuLinks(details) {
    if (!details || !details.open) return;
    var links = details.querySelector(".menu-links");
    if (!links) return;
    var margin = 8;
    var vw = document.documentElement.clientWidth || window.innerWidth;
    links.style.left = "0px";
    links.style.right = "auto";
    var groupRect = details.getBoundingClientRect();
    var originLeft = groupRect.left + (details.clientLeft || 0);
    var panelWidth = links.getBoundingClientRect().width;
    var desiredLeft = groupRect.left;
    if (desiredLeft + panelWidth > vw - margin) {
      desiredLeft = vw - margin - panelWidth;
    }
    if (desiredLeft < margin) {
      desiredLeft = margin;
    }
    links.style.left = (desiredLeft - originLeft).toFixed(2) + "px";
  }

  function positionOpenMenus() {
    menu.querySelectorAll("details.menu-group[open]").forEach(positionMenuLinks);
  }

  menu.addEventListener("toggle", function (event) {
    var target = event.target;
    if (!target || target.tagName !== "DETAILS") return;
    if (target.open) {
      closeLangMenu();
      clearMenuHighlight();
      closeAllMenus(target);
      positionMenuLinks(target);
    } else {
      var links = target.querySelector(".menu-links");
      if (links) {
        links.style.left = "";
        links.style.right = "";
      }
    }
  }, true);

  menu.addEventListener("click", function (event) {
    var summary = event.target.closest("summary");
    if (summary) {
      var details = summary.closest("details");
      closeLangMenu();
      if (details && !details.open) {
        clearMenuHighlight();
        closeAllMenus(details);
      }
      return;
    }
    var link = event.target.closest("a");
    if (!link) return;
    var href = link.getAttribute("href") || "";
    var parts = href.split("/");
    var clickedCat = parts.length > 1 ? parts[1] : null;
    closeAllMenus();
    closeLangMenu();
    if (href === location.hash) {
      applyMenuHighlight(clickedCat);
      var state = parseHash();
      if (state.version === latest) showLatest(state.category);
      else scrollToSection(alternate, state.category, false);
    } else {
      pendingMenuHighlight = clickedCat;
    }
  });

  if (langButton && langMenu) {
    langButton.addEventListener("click", function () {
      var nextOpen = langMenu.hidden;
      closeAllMenus();
      langMenu.hidden = !nextOpen;
      langButton.setAttribute("aria-expanded", String(nextOpen));
    });
    langMenu.addEventListener("click", function (event) {
      var btn = event.target.closest("button[data-lang]");
      if (!btn) return;
      var nextLang = btn.getAttribute("data-lang") === "en" ? "en" : "ko";
      closeLangMenu();
      if (nextLang === currentLang) return;
      currentLang = nextLang;
      saveLang(currentLang);
      applyLatestLanguage();
      var state = parseHash();
      var version = document.querySelector('option[value="' + state.version + '"]') ? state.version : latest;
      setMenu(version, highlightedCategory);
      updateBannerHeight();
      if (version !== latest) {
        if (archiveFiles[version]) updateArchiveLangNote();
        else showArchive(version, state.category);
      }
      document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
    });
  }

  document.addEventListener("click", function (event) {
    if (!menu.contains(event.target)) closeAllMenus();
    if (langPicker && !langPicker.contains(event.target)) closeLangMenu();
  });

  select.addEventListener("change", function () {
    closeAllMenus();
    closeLangMenu();
    pendingMenuHighlight = null;
    clearMenuHighlight();
    location.hash = "#" + select.value + "/" + firstCategory(select.value);
  });
  latestButton.addEventListener("click", function () {
    closeAllMenus();
    closeLangMenu();
    pendingMenuHighlight = null;
    clearMenuHighlight();
    location.hash = "#" + latest + "/" + firstCategory(latest);
  });
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", function () {
    updateBannerHeight();
    positionOpenMenus();
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  });
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(function () {
      updateBannerHeight();
      positionOpenMenus();
    });
    ro.observe(banner);
    if (topbar) ro.observe(topbar);
    ro.observe(menu);
  }

  renderSceneGalleries();
  snapshotKoreanPanel();
  applyLatestLanguage();
  if (!location.hash) location.replace("#" + latest + "/" + firstCategory(latest));
  else render();
})();
