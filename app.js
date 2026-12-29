(function () {
  "use strict";

  var latest = "v0.4.0";
  var menus = {
    "v0.4.0": [
      ["overview", "개요"], ["map", "배치"], ["rooms", "방 20가지"],
      ["obstacles", "오브젝트"], ["encounters", "매복과 추적"], ["movement", "탐색"],
      ["difficulty", "난이도"], ["battle", "전투"], ["items", "아이템"], ["updates", "업데이트"]
    ],
    "v0.3.0": [
      ["overview", "개요"], ["exploration", "탐색"], ["encounters", "조우"],
      ["battle", "전투"], ["monsters", "몬스터"], ["bosses", "보스"],
      ["items", "아이템"], ["death", "사망"], ["updates", "업데이트"]
    ],
    "v0.2.4": [
      ["move", "이동"], ["ambush", "매복"], ["glint", "반짝임"], ["chest", "상자"],
      ["drop", "드롭"], ["fallen", "쓰러진 자리"], ["bag", "가방"], ["gear", "장비"],
      ["battle", "전투"], ["changes", "업데이트"]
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
  var title = document.getElementById("page-title");
  var latestButton = document.getElementById("latest-button");

  function setMenu(version, category) {
    var items = menus[version] || [["overview", "개요"], ["updates", "업데이트"]];
    menu.innerHTML = items.map(function (item) {
      var active = item[0] === category ? ' class="active"' : "";
      var current = item[0] === category ? ' aria-current="location"' : "";
      return '<a' + active + current + ' href="#' + version + "/" + item[0] + '">' + item[1] + "</a>";
    }).join("");
  }

  function parseHash() {
    var match = /^#(v\d+\.\d+\.\d+)(?:\/([a-z-]+))?$/.exec(location.hash);
    return match ? { version: match[1], category: match[2] || null } : { version: latest, category: null };
  }

  function showArchive(version, category) {
    latestPanel.hidden = true;
    alternate.hidden = false;
    if (version === "v0.3.0") {
      alternate.innerHTML = '<iframe id="old-frame" title="v0.3.0 아카이브 페이지"></iframe>';
      var frame = document.getElementById("old-frame");
      frame.src = "historical-v0.3.0.html";
      frame.addEventListener("load", function () {
        if (category) {
          try { frame.contentWindow.location.hash = category; } catch (_) {}
        }
      });
    } else if (version === "v0.2.4") {
      alternate.innerHTML = '<iframe id="old-frame" title="v0.2.4 아카이브 페이지"></iframe>';
      var frame024 = document.getElementById("old-frame");
      frame024.src = "historical-v0.2.4.html";
      frame024.addEventListener("load", function () {
        if (category) {
          try { frame024.contentWindow.location.hash = category; } catch (_) {}
        }
      });
    } else {
      alternate.innerHTML =
        '<section id="overview" class="alternate"><h2>' + version + ' 요약</h2><p class="lead">' +
        (summaries[version] || "이전 버전 요약") +
        '</p><p class="no-photos">사진 없음. 이 버전은 사진이 제공되지 않았습니다.</p></section>' +
        '<section id="updates" class="alternate"><h2>업데이트</h2><p>이 버전의 주요 변경 사항입니다.</p></section>';
    }
  }

  function showLatest(category) {
    title.textContent = "로그라이크 게임 review";
    latestPanel.hidden = false;
    alternate.hidden = true;
    if (category && category !== "overview") {
      var target = document.getElementById(category);
      if (target) requestAnimationFrame(function () { target.scrollIntoView(); });
    } else {
      window.scrollTo(0, 0);
    }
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
    var items = menus[version] || [["overview", "개요"], ["updates", "업데이트"]];
    if (!category || !items.some(function (item) { return item[0] === category; })) category = items[0][0];
    if (location.hash !== "#" + version + "/" + category) history.replaceState(null, "", "#" + version + "/" + category);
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
    var version = select.value;
    var category = (menus[version] || [["overview", "개요"]])[0][0];
    location.hash = "#" + version + "/" + category;
  });
  latestButton.addEventListener("click", function () { location.hash = "#v0.4.0/overview"; });
  window.addEventListener("hashchange", function () { render(); });
  window.addEventListener("resize", function () {
    updateBannerHeight();
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  });
  if ("ResizeObserver" in window) new ResizeObserver(updateBannerHeight).observe(banner);

  if (!location.hash) location.replace("#v0.4.0/overview");
  else render();
})();
