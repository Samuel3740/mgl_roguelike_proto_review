(function () {
  "use strict";

  var latest = "v0.4.0";
  var menus = {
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

  var summaries = {
    "v0.2.3": "v0.2.3에서는 전투 승리 후 회복량을 12에서 11로 낮췄습니다.",
    "v0.2.2": "v0.2.2에서는 4×4 가방과 바닥 반짝임·상자 줍기, 드롭 가방 입장과 사망 장비를 추가했습니다.",
    "v0.2.1": "v0.2.1에서는 고블린 6종의 행동과 예고, 독, 완전 방어와 강공격을 추가했습니다.",
    "v0.2.0": "v0.2.0에서는 고블린 6종의 그림과 움직임, 고블린 소굴을 추가했습니다.",
    "v0.1.0": "v0.1.0은 2.5D 탐색과 1인칭 전투를 갖춘 첫 버전입니다."
  };

  var select = document.getElementById("version-select");
  var menu = document.getElementById("category-menu");
  var latestPanel = document.getElementById("latest-panel");
  var alternate = document.getElementById("alternate-panel");
  var banner = document.getElementById("old-banner");
  var latestButton = document.getElementById("latest-button");
  var archiveCache = {};

  var sceneCaptures = {
    overview: [
      ["map-start-1", "시작 맵의 HUD와 스테이지 지도, 오른쪽 출구"]
    ],
    map: [
      ["map-start-1", "시드 1: 맵 8개, 중간보스 맵은 (3,0)"],
      ["map-start-2", "시드 2: 맵 9개, 중간보스 맵은 (1,2)"],
      ["map-start-3", "시드 3: 맵 7개, 중간보스 맵은 (0,2)"],
      ["map-explored-1", "시드 1: 같은 스테이지를 둘러본 뒤의 지도"],
      ["map-explored-2", "시드 2: 같은 스테이지를 둘러본 뒤의 지도"],
      ["map-explored-3", "시드 3: 같은 스테이지를 둘러본 뒤의 지도"]
    ],
    objects: [
      ["room-04", "기둥 두 줄이 놓인 맵"],
      ["room-05", "가운데가 파인 바위 더미"],
      ["room-06", "철창 울타리와 우회 통로"],
      ["room-18", "오두막 두 채와 화덕이 있는 야영지"]
    ],
    movement: [
      ["walk-1", "오른쪽으로 걷는 연속 프레임 1"],
      ["walk-2", "오른쪽으로 걷는 연속 프레임 2"],
      ["walk-3", "오른쪽으로 걷는 연속 프레임 3"],
      ["walk-4", "오른쪽으로 걷는 연속 프레임 4"]
    ],
    pathing: [
      ["chase-1", "추적형 투사가 알아챈 순간"],
      ["chase-2", "철창 앞에서 플레이어 쪽으로 다가옴"],
      ["chase-3", "철창에 막혀 돌아가기 직전"],
      ["chase-4", "철창을 피해 위쪽으로 이동"],
      ["chase-5", "철창 위쪽을 돌아서 접근"],
      ["chase-6", "플레이어 바로 위에 도착해 조우 직전"]
    ],
    raid: [
      ["action-20-raid-player", "전사가 멈춰 있던 궁수에게 다가가 먼저 기습"],
      ["action-21-raid-monster", "가만히 있던 전사가 다가온 궁수에게 기습당함"]
    ],
    ambush: [
      ["ambush-1", "어둠 속에서 고블린 궁수가 나타남"],
      ["ambush-2", "매복 문구와 함께 덮쳐 오는 장면"],
      ["ambush-3", "횃불이 다시 켜지고 전투 자세를 취함"],
      ["ambush-4", "매복 직후 행동을 고르는 장면"],
      ["ambush-5", "궁수의 화살에 맞은 뒤"]
    ],
    battle: [
      ["action-01-sword", "검 공격"],
      ["action-02-strong", "강공격"],
      ["action-03-aim-menu", "약점 노리기와 성공률 표시"],
      ["action-04-aim-hit", "약점 공격 명중과 실드 감소"],
      ["action-05-aim-miss", "약점 공격 빗나감"],
      ["action-06-break", "적 브레이크"],
      ["action-07-broken-rest", "브레이크된 적의 행동 불가"],
      ["action-08-broken-double-damage", "브레이크 중 2배 피해"],
      ["action-09-double-player", "전사의 2회 행동"],
      ["action-10-double-enemy", "적의 2회 행동"],
      ["action-11-bash", "방패 치기"],
      ["action-12-bash-reduced", "방패 치기를 사용해 받는 피해 감소"],
      ["action-13-guard", "완전 방어"],
      ["action-14-guard-blocked", "완전 방어로 화살 막기"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"],
      ["action-16-potion-drink", "회복약 사용"],
      ["action-17-potion-healed", "회복약 사용 뒤 HP 회복"],
      ["action-18-pass-menu", "강공격 다음 턴에 넘기기와 가방만 선택 가능"],
      ["action-19-pass", "넘기기로 숨 고르기"],
      ["action-20-raid-player", "전사가 먼저 시작하는 기습 공격"],
      ["action-21-raid-monster", "몬스터가 먼저 시작하는 기습 공격"],
      ["battle-normal-2-aim", "일반 전투에서 약점 노리기 성공률 표시"],
      ["battle-normal-3-miss", "일반 전투에서 약점 공격이 빗나감"],
      ["battle-normal-4-enemy-hit", "일반 전투에서 적의 공격을 받음"]
    ],
    monsters: [
      ["battle-normal-1-menu", "고블린 투사와의 전투"],
      ["battle-normal-5-rogue", "고블린 도적과의 전투"],
      ["battle-normal-7-archer", "고블린 궁수와의 전투"]
    ],
    bosses: [
      ["battle-midboss-hobgoblin-1-menu", "홉 고블린과의 전투 시작"],
      ["battle-midboss-hobgoblin-2-hit", "홉 고블린에게 검 공격 명중"],
      ["battle-midboss-hobgoblin-3-enemy-hit", "홉 고블린의 망치 공격"],
      ["battle-midboss-rider-1-menu", "고블린 라이더와의 전투 시작"],
      ["battle-midboss-rider-2-bow", "고블린 라이더의 활 공격"],
      ["battle-midboss-rider-3-melee", "고블린 라이더의 근접 공격"],
      ["battle-finalboss-1-menu", "낙오된 고블린 검사와의 전투 시작"],
      ["battle-finalboss-2-hit", "낙오된 고블린 검사에게 검 공격 명중"],
      ["battle-finalboss-3-strong", "검사의 강공격으로 쓰러지는 순간"],
      ["trace-hobgoblin", "홉 고블린 맵 옆의 전투 흔적"],
      ["trace-rider", "고블린 라이더 맵 옆의 전투 흔적"],
      ["trace-final-boss", "최종보스 맵 근처의 전투 흔적"],
      ["gate-1-locked", "중간보스 맵에 들어가 잠긴 문"],
      ["gate-2-open", "중간보스를 쓰러뜨린 뒤 열린 문"]
    ],
    poison: [
      ["poison-explore", "탐색 중 다섯 걸음마다 1 피해를 주는 독"],
      ["poison-battle", "전투 턴이 끝날 때 2 피해를 주는 독"],
      ["battle-normal-6-poison", "고블린 도적의 독 단검에 중독"]
    ],
    chest: [
      ["chest-1-closed", "닫힌 상자"],
      ["chest-2-open-taken", "상자를 열고 철 방패를 얻음"],
      ["chest-3-empty", "비어 있는 열린 상자"],
      ["chest-4-open-shield-left", "가방에 들어가지 않은 철 방패가 상자에 남음"],
      ["chest-5-open-sword-left", "가방에 들어가지 않은 병사의 검이 상자에 남음"]
    ],
    glint: [
      ["glint-1-before", "바닥에 놓인 반짝임"],
      ["glint-2-picked", "반짝임을 밟아 해독제를 얻음"],
      ["glint-3-bag-full", "가방이 가득 차 해독제를 남겨 둠"]
    ],
    drops: [
      ["drop-1-battle", "도적을 쓰러뜨리고 회복약을 얻음"],
      ["drop-2-explore", "탐색으로 돌아온 뒤의 전리품 알림"]
    ],
    bag: [
      ["bag-1-start", "시작 가방: 회복약 2개와 해독제 1개"],
      ["bag-2-found-sword", "상자에서 얻은 고블린 장검 선택"],
      ["bag-3-worn-sword", "고블린 장검을 착용한 뒤"],
      ["bag-4-found-shield", "철 방패를 얻어 가방이 가득 찬 상태"],
      ["bag-5-worn-shield", "철 방패를 착용한 뒤"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"]
    ],
    gear: [
      ["bag-2-found-sword", "상자에서 얻은 고블린 장검"],
      ["bag-3-worn-sword", "착용한 고블린 장검"],
      ["bag-4-found-shield", "상자에서 얻은 철 방패"],
      ["bag-5-worn-shield", "착용한 철 방패"],
      ["death-2-sword-intact", "회수한 강철 검은 그대로이고 나무 방패는 조각"],
      ["relic", "중간보스 처치 보상: 성장과 힘의 부적"]
    ],
    potion: [
      ["bag-1-start", "회복약 2개와 해독제 1개로 시작"],
      ["action-15-potion-bag", "전투 중 가방에서 회복약 선택"],
      ["action-16-potion-drink", "회복약을 마시는 장면"],
      ["action-17-potion-healed", "회복약 사용 뒤 HP 회복"]
    ],
    death: [
      ["death-1-screen", "사망 화면: 재시작 버튼만 표시"],
      ["death-2-sword-intact", "다음 회차: 강철 검은 그대로이고 나무 방패는 조각"],
      ["death-3-sword-recovered", "강철 검을 회수"],
      ["death-4-both-broken", "시작 장비로 다시 죽어 검과 방패가 모두 조각"],
      ["death-5-nothing-left", "조각을 밟았을 때 회수할 것이 없다는 안내"],
      ["death-6-both-intact", "확인용으로 꾸민 장면: 첫 회차에 고급 검과 철 방패를 지급한 뒤 실제로 사망·재시작"],
      ["death-7-both-recovered", "확인용으로 꾸민 장면: 죽은 자리에서 검을 회수하고 방패는 바닥에 남김"]
    ],
    clear: [
      ["clear", "확인용으로 꾸민 장면: 시작 공격력에 +400을 더해 최종보스를 처치"]
    ]
  };

  var sceneVideos = {
    movement: [
      { file: "clip-walk", durationMs: 7400, caption: "7.40초 · 네 방향으로 걷고 출구를 지나 다음 맵으로 이동" }
    ],
    pathing: [
      { file: "clip-chase", durationMs: 5000, caption: "5.00초 · 추적형 궁수가 철창을 돌아와 접촉하고 전투로 전환" }
    ],
    raid: [
      { file: "clip-raid-player", durationMs: 5600, caption: "5.60초 · 멈춰 있던 궁수에게 다가가 전사가 먼저 기습" },
      { file: "clip-raid-monster", durationMs: 5867, caption: "5.87초 · 멈춰 있던 전사가 다가온 궁수에게 기습당함" }
    ],
    ambush: [
      { file: "clip-ambush", durationMs: 5600, caption: "5.60초 · 걷다가 매복을 만나 첫 공격을 주고받음" }
    ],
    battle: [
      { file: "clip-battle", durationMs: 5533, caption: "5.53초 · 도적과 행동을 주고받고 전사의 2회 행동으로 승리" }
    ]
  };

  function createFigure(media, caption) {
    var figure = document.createElement("figure");
    figure.appendChild(media);
    var figcaption = document.createElement("figcaption");
    var description = document.createElement("p");
    description.textContent = caption;
    figcaption.appendChild(description);
    figure.appendChild(figcaption);
    return figure;
  }

  function renderSceneGalleries() {
    document.querySelectorAll(".scene-gallery[data-scene]").forEach(function (gallery) {
      var category = gallery.getAttribute("data-scene");
      var grid = document.createElement("div");
      grid.className = "photo-grid";

      (sceneVideos[category] || []).forEach(function (clip) {
        var image = document.createElement("img");
        image.src = "videos/v0.4.0/" + clip.file + ".webp";
        image.alt = clip.caption;
        image.loading = "lazy";
        image.decoding = "async";
        image.addEventListener("load", function () {
          window.setTimeout(function () {
            image.src = "videos/v0.4.0/" + clip.file + "-end.webp";
          }, clip.durationMs);
        }, { once: true });
        grid.appendChild(createFigure(image, clip.caption));
      });

      (sceneCaptures[category] || []).forEach(function (capture) {
        var image = document.createElement("img");
        image.src = "images/v0.4.0/" + capture[0] + ".webp";
        image.alt = capture[1];
        image.loading = "lazy";
        image.decoding = "async";
        grid.appendChild(createFigure(image, capture[1]));
      });

      gallery.replaceChildren(grid);
    });
  }

  document.querySelectorAll("#rooms img").forEach(function (image) {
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
      return '<details class="menu-group' + (isActive ? " active-group" : "") + '"><summary>' +
        group[0] + '</summary><div class="menu-links">' + links + "</div></details>";
    }).join("");
  }

  function parseHash() {
    var match = /^#(v\d+\.\d+\.\d+)(?:\/([a-z-]+))?$/.exec(location.hash);
    return match ? { version: match[1], category: match[2] || null } : { version: latest, category: null };
  }

  function updateTerminology(value) {
    return value
      .replace(/방(?=$|[\s.,!?·:;()[\]{}]|은|이|을|에|에서|으로|과|마다|의|만|까지|도|부터|처럼|인|입|하고|보다|당|끼리|조차|뿐)/g, function (match, offset, text) {
        return offset > 0 && text.charAt(offset - 1) === "가" ? match : "맵";
      })
      .replace(/한\s*층/g, "한 스테이지")
      .replace(/(\d+)\s*층/g, "$1스테이지")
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
      var file = version === "v0.3.0" ? "historical-v0.3.0.html" : "historical-v0.2.4.html";
      archiveCache[version] = fetch(file).then(function (response) {
        if (!response.ok) throw new Error("Archive request failed: " + response.status);
        return response.text();
      }).then(function (markup) {
        var documentArchive = new DOMParser().parseFromString(markup, "text/html");
        var source = version === "v0.3.0"
          ? documentArchive.querySelector("#latest-panel")
          : documentArchive.querySelector("main");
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

  function scrollToSection(container, category) {
    if (!category || category === "overview") {
      window.scrollTo(0, 0);
      return;
    }
    var target = container.querySelector('[id="' + category + '"]');
    if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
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

    if (version === "v0.3.0" || version === "v0.2.4") {
      loadArchive(version).then(function (content) {
        if (select.value !== version || parseHash().version !== version) return;
        alternate.replaceChildren(content);
        scrollToSection(alternate, category);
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
    scrollToSection(alternate, category);
  }

  function showLatest(category) {
    setLatestSectionsHidden(false);
    latestPanel.hidden = false;
    alternate.hidden = true;
    scrollToSection(latestPanel, category);
  }

  function updateBannerHeight() {
    var height = banner.hidden ? 0 : banner.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--old-banner-height", height + "px");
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

  select.addEventListener("change", function () {
    location.hash = "#" + select.value + "/" + firstCategory(select.value);
  });
  latestButton.addEventListener("click", function () { location.hash = "#v0.4.0/overview"; });
  window.addEventListener("hashchange", render);
  window.addEventListener("resize", function () {
    updateBannerHeight();
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  });
  if ("ResizeObserver" in window) new ResizeObserver(updateBannerHeight).observe(banner);

  renderSceneGalleries();
  if (!location.hash) location.replace("#v0.4.0/overview");
  else render();
})();
