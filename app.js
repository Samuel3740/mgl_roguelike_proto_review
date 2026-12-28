(function () {
  "use strict";

  var latest = "v0.3.0";
  var menus = {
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
    "v0.2.3": "v0.2.3에서는 전투 승리 후 회복량을 12에서 11로 낮췄습니다. 화면 구성은 v0.2.2와 같습니다.",
    "v0.2.2": "v0.2.2에서는 4x4 가방과 바닥 반짝임·상자 줍기를 도입했습니다. 드롭을 가방에 넣고, 사망한 자리에 검과 방패를 남겼으며 라이더의 2회 공격을 예고했습니다.",
    "v0.2.1": "v0.2.1에서는 고블린 6종의 행동과 예고, 독, 완전 방어, 강공격을 추가했습니다. 부스트는 제거하고 라이더를 추가했으며 일반·고급 장비와 내구도를 도입했습니다.",
    "v0.2.0": "v0.2.0에서는 고블린 6종의 그림과 움직임, 고블린 소굴을 추가했습니다. 전투는 v0.1의 부스트 규칙을 따랐고 라이더는 아직 등장하지 않았습니다.",
    "v0.1.0": "v0.1.0은 2.5D 탐색과 1인칭 전투를 갖춘 첫 버전입니다. 슬라임 등 당시 몬스터가 등장합니다."
  };

  var select = document.getElementById("version-select");
  var menu = document.getElementById("category-menu");
  var latestPanel = document.getElementById("latest-panel");
  var alternate = document.getElementById("alternate-panel");
  var banner = document.getElementById("old-banner");
  var title = document.getElementById("page-title");
  var latestButton = document.getElementById("latest-button");

  function setMenu(version, category) {
    var items = menus[version];
    if (!items) items = [["overview", "개요"], ["updates", "업데이트"]];
    menu.innerHTML = items.map(function (item) {
      var active = item[0] === category ? ' class="active"' : "";
      var current = item[0] === category ? ' aria-current="location"' : "";
      return '<a' + active + current + ' href="#' + version + "/" + item[0] + '">' + item[1] + "</a>";
    }).join("");
  }

  function parseHash() {
    var match = /^#(v\d+\.\d+\.\d+)(?:\/([a-z-]+))?$/.exec(location.hash);
    if (match) return { version: match[1], category: match[2] || null };
    return { version: latest, category: null };
  }

  function showSummary(version, category) {
    var v = version.slice(1);
    title.textContent = "로그라이크 게임 review";
    latestPanel.hidden = true;
    alternate.hidden = false;
    alternate.innerHTML =
      '<section id="overview" class="alternate"><h2>v' + v + ' 요약</h2>' +
      '<p class="lead">' + summaries[version] + '</p>' +
      '<p class="no-photos">사진 없음. 이 버전은 사진이 제공되지 않았습니다.</p></section>' +
      '<section id="updates" class="alternate"><h2>업데이트</h2><p>이 버전의 주요 변경 사항입니다.</p></section>';
    if (category === "updates") document.getElementById("updates").scrollIntoView();
  }

  function showV024(category) {
    title.textContent = "로그라이크 게임 review";
    latestPanel.hidden = true;
    alternate.hidden = false;
    alternate.innerHTML = '<iframe id="old-frame" title="v0.2.4 아카이브 페이지"></iframe>';
    var frame = document.getElementById("old-frame");
    fetch("historical-v0.2.4.html").then(function (response) {
      return response.text();
    }).then(function (html) {
      frame.srcdoc = html;
      frame.addEventListener("load", function () {
        try { frame.contentWindow.location.hash = category; } catch (_) {}
      });
    }).catch(function () {
      frame.srcdoc = "<p>이전 버전 페이지를 불러오지 못했습니다.</p>";
    });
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

  function render(updateUrl) {
    var state = parseHash();
    var version = state.version;
    var category = state.category;
    if (!document.querySelector('option[value="' + version + '"]')) version = latest;
    var items = menus[version] || [["overview", "개요"], ["updates", "업데이트"]];
    if (!category || !items.some(function (item) { return item[0] === category; })) {
      category = items[0][0];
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
    else if (version === "v0.2.4") showV024(category);
    else showSummary(version, category);

    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  }

  function updateBannerHeight() {
    var height = banner.hidden ? 0 : banner.getBoundingClientRect().height;
    document.documentElement.style.setProperty("--old-banner-height", height + "px");
  }

  if ("ResizeObserver" in window) {
    var bannerObserver = new ResizeObserver(updateBannerHeight);
    bannerObserver.observe(banner);
  }

  window.addEventListener("resize", updateBannerHeight);

  select.addEventListener("change", function () {
    var version = select.value;
    var category = (menus[version] || [["overview", "개요"]])[0][0];
    location.hash = "#" + version + "/" + category;
  });

  latestButton.addEventListener("click", function () {
    location.hash = "#v0.3.0/overview";
  });

  window.addEventListener("hashchange", function () { render(false); });
  window.addEventListener("resize", function () {
    document.documentElement.dataset.overflow = String(document.documentElement.scrollWidth > innerWidth);
  });

  if (!location.hash) {
    location.replace("#v0.3.0/overview");
  } else {
    render(true);
  }
})();
