/* 미주제일장로교회 홈페이지 공통 스크립트
   - 상단 메뉴·휴대폰 메뉴·바닥글을 모든 페이지에 똑같이 그립니다.
   - 주보(NEWS)·칼럼(COLUMNS)·게시판(POSTS)·갤러리(ALBUMS) 데이터를 각 페이지 자리에 그립니다.
   데이터 파일: bulletin/news.js, columns/columns.js, board/posts.js, gallery/albums.js */
(function () {
  "use strict";
  var ROOT = window.ROOT || "";          // 미리보기(/new/)에서는 "../"
  var PAGE = document.body.getAttribute("data-page") || "home";
  function asset(p) { return !p || /^(https?:|\/|data:)/.test(p) ? p : ROOT + p; }

  /* ---------- 메뉴 ---------- */
  var MENU = [
    { key: "about", label: "교회 소개", href: "about.html", sub: [["인사말과 비전", "about.html#greeting"], ["사명 선언문", "about.html#mission"], ["담임목사와 섬기는 사람들", "about.html#pastor"], ["오시는 길", "about.html#visit"]] },
    { key: "worship", label: "예배", href: "worship.html", sub: [["예배 안내", "worship.html#times"], ["처음 오신 분께", "worship.html#newcomers"], ["헌금 안내", "worship.html#offering"]] },
    { key: "word", label: "말씀", href: "column.html", sub: [["목회 칼럼", "column.html"]] },
    { key: "news", label: "교회소식", href: "news.html", sub: [["주보", "news.html"], ["게시판", "board.html"]] },
    { key: "gallery", label: "갤러리", href: "gallery.html", sub: [["교회 앨범", "gallery.html"]] }
  ];

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var head = document.getElementById("site-head");
  if (head) {
    head.className = "site-head" + (PAGE === "home" ? " over-hero" : "");
    var bar = el("div", "bar");
    var logo = el("a", "logo"); logo.href = "index.html";
    logo.appendChild(el("b", null, "미주제일장로교회")); logo.appendChild(el("small", null, "First Korean Presbyterian Church"));
    bar.appendChild(logo);
    var ul = el("ul", "menu"); ul.setAttribute("aria-label", "주요 메뉴");
    MENU.forEach(function (m) {
      var li = el("li"), a = el("a", null, m.label); a.href = m.href;
      if (m.key === PAGE || (m.key === "news" && PAGE === "board")) a.setAttribute("aria-current", "page");
      li.appendChild(a);
      if (m.sub.length > 1 || m.sub[0][1] !== m.href) {
        var s = el("ul", "sub");
        m.sub.forEach(function (x) { var l2 = el("li"), a2 = el("a", null, x[0]); a2.href = x[1]; l2.appendChild(a2); s.appendChild(l2); });
        li.appendChild(s);
      }
      ul.appendChild(li);
    });
    bar.appendChild(ul);
    var burger = el("button", "burger"); burger.type = "button"; burger.setAttribute("aria-label", "메뉴 열기"); burger.setAttribute("aria-expanded", "false");
    burger.appendChild(el("span")); bar.appendChild(burger);
    head.appendChild(bar);

    var drawer = el("nav", "drawer"); drawer.setAttribute("aria-label", "메뉴");
    MENU.forEach(function (m) {
      var d = el("details"); if (m.key === PAGE) d.open = true;
      d.appendChild(el("summary", null, m.label));
      var box = el("div");
      m.sub.forEach(function (x) { var a = el("a", null, x[0]); a.href = x[1]; box.appendChild(a); });
      d.appendChild(box); drawer.appendChild(d);
    });
    var dc = el("div", "d-contact"); dc.innerHTML = "주일예배 오후 1시 30분<br>165 Main St. Little Ferry, NJ 07643<br>(201) 699-2889";
    drawer.appendChild(dc);
    head.appendChild(drawer);

    function setMenu(open) {
      head.classList.toggle("menu-open", open); document.body.classList.toggle("no-scroll", open);
      burger.setAttribute("aria-expanded", String(open)); burger.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
    }
    burger.addEventListener("click", function () { setMenu(!head.classList.contains("menu-open")); });
    drawer.addEventListener("click", function (e) { if (e.target.tagName === "A") setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
    if (PAGE === "home") {
      var onScroll = function () { head.classList.toggle("scrolled", window.scrollY > 40); };
      window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    }
  }

  var foot = document.getElementById("site-foot");
  if (foot) {
    foot.className = "site-foot";
    foot.innerHTML =
      '<div class="cols">' +
      '<div><b>미주제일장로교회</b><p>First Korean Presbyterian Church<br>재미한인예수교장로회(KPCA) 고신</p></div>' +
      '<div><h3>찾아오시는 길</h3><p>165 Main St.<br>Little Ferry, NJ 07643<br><a href="https://www.google.com/maps/search/?api=1&amp;query=165+Main+St+Little+Ferry+NJ+07643">구글 지도에서 보기</a></p></div>' +
      '<div><h3>연락처</h3><p>(201) 699-2889<br>mijuchurchnj@gmail.com<br>주일예배 오후 1시 30분</p></div>' +
      '</div><p class="copy-line">담임목사 양영철</p>';
  }

  /* ---------- 공통 도구 ---------- */
  var DOW = ["주일", "월", "화", "수", "목", "금", "토"];
  var TODAY = (function () { try { return new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" }); } catch (e) { return new Date().toISOString().slice(0, 10); } })();
  function rich(tag, text) {
    var e = el(tag);
    String(text).split("**").forEach(function (part, i) {
      if (!part) return;
      var holder = i % 2 ? el("b") : e;
      part.split("\n").forEach(function (line, k) { if (k) holder.appendChild(document.createElement("br")); holder.appendChild(document.createTextNode(line)); });
      if (i % 2) e.appendChild(holder);
    });
    return e;
  }
  function fmtDate(s) {
    var p = s.split("-").map(Number), d = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    return p[0] + "년 " + p[1] + "월 " + p[2] + "일" + (d.getUTCDay() === 0 ? " 주일" : " (" + DOW[d.getUTCDay()] + ")");
  }
  function ymd(s) { var p = s.split("-").map(Number); return p[0] + "년 " + p[1] + "월 " + p[2] + "일"; }
  function noticeParts(n) { var m = /^\*\*(.+?)\*\*\s*·\s*([\s\S]*)$/.exec(n); return m ? [m[1], m[2]] : null; }
  function albumKey(a) { var m = /gallery\/([A-Za-z0-9-]+)\//.exec(a.photos[0] || ""); return m ? m[1] : ""; }

  var NEWS = window.NEWS || [];
  var COLUMNS = (window.COLUMNS || []).filter(function (c) { return c.date <= TODAY; });
  var POSTS = (window.POSTS || []).filter(function (p) { return p.date <= TODAY; })
    .sort(function (a, b) { return (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0) || (a.date < b.date ? 1 : -1); });
  var ALBUMS = window.ALBUMS || [];

  /* ---------- 사진 크게 보기 ---------- */
  var dlg = null, vImg, vCap, vList = [], vIdx = 0;
  function ensureViewer() {
    if (dlg) return;
    dlg = el("dialog", "viewer"); dlg.setAttribute("aria-label", "사진 크게 보기");
    dlg.innerHTML = '<button class="close" type="button">닫기 ✕</button><button class="nav prev" type="button" aria-label="이전 사진">‹</button><img alt=""><button class="nav next" type="button" aria-label="다음 사진">›</button><p></p>';
    document.body.appendChild(dlg);
    vImg = dlg.querySelector("img"); vCap = dlg.querySelector("p");
    dlg.querySelector(".close").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".prev").addEventListener("click", function (e) { e.stopPropagation(); step(-1); });
    dlg.querySelector(".next").addEventListener("click", function (e) { e.stopPropagation(); step(1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
    var tx = null;
    dlg.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) { if (tx == null) return; var dx = e.changedTouches[0].clientX - tx; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); tx = null; });
  }
  function showV() {
    var it = vList[vIdx]; vImg.src = asset(it.src); vImg.alt = it.cap || "";
    vCap.textContent = (it.cap || "") + (vList.length > 1 ? "  (" + (vIdx + 1) + " / " + vList.length + ")" : "");
    dlg.querySelector(".prev").hidden = dlg.querySelector(".next").hidden = vList.length < 2;
  }
  function openViewer(list, idx) { ensureViewer(); vList = list; vIdx = idx || 0; showV(); try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); } }
  function step(n) { if (!vList.length) return; vIdx = (vIdx + n + vList.length) % vList.length; showV(); }
  function thumb(src, cap, list, idx) {
    var b = el("button", "thumb"); b.type = "button"; b.setAttribute("aria-label", (cap || "사진") + " 크게 보기");
    var i = el("img"); i.src = asset(src); i.alt = cap || ""; i.loading = "lazy"; b.appendChild(i);
    b.addEventListener("click", function () { openViewer(list || [{ src: src, cap: cap }], idx || 0); });
    return b;
  }

  /* ---------- 주보 (news.html) ---------- */
  var newsList = document.getElementById("news-list");
  if (newsList) NEWS.forEach(function (w, idx) {
    var d = el("details", "week"); d.id = "w-" + w.date; if (idx === 0) d.open = true;
    var s = el("summary");
    s.appendChild(el("span", "date", fmtDate(w.date)));
    if (w.sermon && w.sermon.title) s.appendChild(el("span", "title", w.sermon.title));
    d.appendChild(s);
    var body = el("div", "week-body"), left = el("div"), right = el("div");
    if (w.sermon) {
      left.appendChild(el("h3", null, "주일 말씀"));
      left.appendChild(el("p", "sermon", w.sermon.title));
      left.appendChild(el("p", "sermon-ref", [w.sermon.ref, w.sermon.preacher].filter(Boolean).join(", ")));
    }
    if (w.notices && w.notices.length) {
      left.appendChild(el("h3", null, "교회 소식"));
      var ul = el("ul", "notices");
      w.notices.forEach(function (n) {
        var m = noticeParts(n);
        if (m) { var li = el("li"); li.appendChild(el("b", "n-title", m[0])); li.appendChild(rich("span", m[1])); ul.appendChild(li); }
        else ul.appendChild(rich("li", n));
      });
      left.appendChild(ul);
    }
    right.appendChild(el("h3", null, "주보"));
    var pg = el("div", "pages");
    if (w.pages && w.pages.length) {
      var pl = w.pages.map(function (src, k) { return { src: src, cap: fmtDate(w.date) + " 주보" + (w.pages.length > 1 ? " " + (k + 1) + "면" : "") }; });
      pl.forEach(function (it, k) { pg.appendChild(thumb(it.src, it.cap, pl, k)); });
    }
    right.appendChild(pg);
    if (w.reading && w.reading.length) {
      right.appendChild(el("h3", null, "금주의 성경 읽기"));
      var t = el("table", "reading"), tb = el("tbody");
      w.reading.forEach(function (r) { var tr = el("tr"); tr.appendChild(el("th", null, r[0])); tr.appendChild(el("td", null, r[1])); tb.appendChild(tr); });
      t.appendChild(tb); right.appendChild(t);
    }
    body.appendChild(left); body.appendChild(right); d.appendChild(body); newsList.appendChild(d);
  });

  /* ---------- 목회 칼럼 (column.html) ---------- */
  var colList = document.getElementById("column-list");
  if (colList) COLUMNS.forEach(function (c, idx) {
    var d = el("details", "week"); d.id = "c-" + c.date; if (idx === 0) d.open = true;
    var s = el("summary");
    s.appendChild(el("span", "date", c.title));
    s.appendChild(el("span", "title", fmtDate(c.date) + (c.author ? ", " + c.author : "")));
    d.appendChild(s);
    var b = el("div", "column column-body");
    if (c.image) { var ci = el("img", "col-img"); ci.src = asset(c.image); ci.alt = c.title + (c.subtitle ? ", " + c.subtitle : ""); ci.loading = "lazy"; b.appendChild(ci); }
    if (c.subtitle) b.appendChild(el("p", "col-sub", c.subtitle));
    c.body.forEach(function (p) { if (p.indexOf("## ") === 0) b.appendChild(el("h4", "col-h", p.slice(3))); else b.appendChild(rich("p", p)); });
    d.appendChild(b); colList.appendChild(d);
  });

  /* ---------- 게시판 (board.html) ---------- */
  var bList = document.getElementById("board-list"), bCats = document.getElementById("board-cats");
  if (bList) {
    var bCat = null, CATS = ["공지", "선교 편지", "자료", "나눔"];
    var drawCats = function () {
      bCats.innerHTML = "";
      [null].concat(CATS).forEach(function (c) {
        var n = POSTS.filter(function (p) { return !c || p.category === c; }).length;
        var b = el("button", null, (c || "전체") + (n ? " " + n : "")); b.type = "button"; b.setAttribute("aria-pressed", String(c === bCat));
        b.addEventListener("click", function () { bCat = c; drawCats(); drawPosts(); });
        bCats.appendChild(b);
      });
    };
    var drawPosts = function (openId) {
      bList.innerHTML = "";
      var list = POSTS.filter(function (p) { return !bCat || p.category === bCat; });
      if (!list.length) { bList.appendChild(el("div", "board-empty", (bCat === "선교 편지" ? "선교사님 편지가" : "글이") + " 이곳에 올라갑니다.")); return; }
      list.forEach(function (p) {
        var d = el("details", "week post"); d.id = "post-" + p.id; if (p.id === openId) d.open = true;
        var s = el("summary");
        s.appendChild(el("span", "cat" + (p.category === "선교 편지" ? " mission" : ""), p.category));
        s.appendChild(el("span", "ptitle", p.title));
        if (p.pinned) s.appendChild(el("span", "pin", "고정"));
        s.appendChild(el("span", "pdate", p.date.replace(/-/g, ".")));
        d.appendChild(s);
        var bd = el("div", "post-body");
        (p.body || []).forEach(function (t) { if (t.indexOf("## ") === 0) bd.appendChild(el("h4", "col-h", t.slice(3))); else bd.appendChild(rich("p", t)); });
        if (p.images && p.images.length) {
          var g = el("div", "pages"), vl = p.images.map(function (src) { return { src: src, cap: p.title }; });
          vl.forEach(function (it, k) { g.appendChild(thumb(it.src, it.cap, vl, k)); }); bd.appendChild(g);
        }
        if (p.links && p.links.length) { var lk = el("div", "post-links"); p.links.forEach(function (l) { var a = el("a", null, l[0]); a.href = asset(l[1]); lk.appendChild(a); }); bd.appendChild(lk); }
        var meta = el("div", "post-meta"); meta.appendChild(el("span", null, (p.author ? p.author + ", " : "") + fmtDate(p.date)));
        var cp = el("button", "post-copy", "이 글 링크 복사"); cp.type = "button";
        cp.addEventListener("click", function () {
          var url = location.origin + location.pathname + "#post-" + p.id;
          try { navigator.clipboard.writeText(url).then(function () { cp.textContent = "복사됨. 카톡에 붙여 넣으세요"; }, function () { cp.textContent = url; }); } catch (e) { cp.textContent = url; }
        });
        meta.appendChild(cp); bd.appendChild(meta); d.appendChild(bd); bList.appendChild(d);
      });
    };
    var openFromHash = function () {
      var h = location.hash.slice(1); if (h.indexOf("post-") !== 0) return;
      var id = h.slice(5); if (!POSTS.some(function (p) { return p.id === id; })) return;
      bCat = null; drawCats(); drawPosts(id);
      var t = document.getElementById(h); if (t) setTimeout(function () { t.scrollIntoView({ block: "start" }); }, 60);
    };
    drawCats(); drawPosts(); openFromHash(); window.addEventListener("hashchange", openFromHash);
  }

  /* ---------- 갤러리 (gallery.html) ---------- */
  var grid = document.getElementById("gallery-grid");
  if (grid) {
    var yearsBox = document.getElementById("albums"), aHead = document.getElementById("album-head");
    var years = []; ALBUMS.forEach(function (a) { var y = a.date.slice(0, 4); if (years.indexOf(y) < 0) years.push(y); });
    var curYear = null, shown = 12;
    var drawYears = function () {
      yearsBox.innerHTML = "";
      [null].concat(years).forEach(function (y) {
        var b = el("button", null, y ? y + "년" : "전체"); b.type = "button"; b.setAttribute("aria-pressed", String(y === curYear));
        b.addEventListener("click", function () { curYear = y; shown = 12; drawYears(); drawAlbums(); });
        yearsBox.appendChild(b);
      });
    };
    var drawAlbums = function () {
      aHead.innerHTML = ""; aHead.hidden = true; yearsBox.style.display = "";
      grid.className = "grid albums-grid"; grid.innerHTML = "";
      var list = ALBUMS.filter(function (a) { return !curYear || a.date.slice(0, 4) === curYear; });
      list.slice(0, shown).forEach(function (a) {
        var card = el("a", "album-card"); card.href = "#a-" + albumKey(a);
        var cov = el("span", "album-cover"), im = el("img"); im.src = asset(a.photos[0]); im.alt = ""; im.loading = "lazy"; cov.appendChild(im);
        cov.appendChild(el("span", "album-count", a.photos.length + "장")); card.appendChild(cov);
        card.appendChild(el("span", "album-title", a.title)); card.appendChild(el("span", "album-date", ymd(a.date)));
        grid.appendChild(card);
      });
      if (list.length > shown) {
        var more = el("button", "more-btn", "앨범 더 보기 (" + (list.length - shown) + "개 더)"); more.type = "button";
        more.addEventListener("click", function () { shown += 12; drawAlbums(); }); grid.appendChild(more);
      }
    };
    var drawAlbum = function (a) {
      yearsBox.style.display = "none"; aHead.hidden = false; aHead.innerHTML = "";
      var back = el("a", "back-btn", "← 앨범 목록"); back.href = "#";
      back.addEventListener("click", function (e) { e.preventDefault(); history.pushState("", "", location.pathname); drawAlbums(); });
      aHead.appendChild(back); aHead.appendChild(el("h3", null, a.title)); aHead.appendChild(el("span", "muted", ymd(a.date) + ", 사진 " + a.photos.length + "장"));
      grid.className = "grid"; grid.innerHTML = "";
      var vl = a.photos.map(function (p) { return { src: p, cap: a.title }; });
      vl.forEach(function (it, k) { var f = el("figure"); f.appendChild(thumb(it.src, it.cap, vl, k)); grid.appendChild(f); });
      window.scrollTo({ top: grid.getBoundingClientRect().top + window.scrollY - 160 });
    };
    var route = function () {
      var h = location.hash.slice(1);
      var a = h.indexOf("a-") === 0 ? ALBUMS.filter(function (x) { return albumKey(x) === h.slice(2); })[0] : null;
      if (a) drawAlbum(a); else drawAlbums();
    };
    drawYears(); route(); window.addEventListener("hashchange", route);
  }

  /* ---------- 메인 화면 ---------- */
  // 첫 화면 사진 넘기기
  var hero = document.querySelector(".hero2");
  if (hero) {
    var slides = hero.querySelectorAll(".slide"), dotsBox = hero.querySelector(".dots"), cur = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var go = function (i) {
      slides[cur].classList.remove("on"); cur = (i + slides.length) % slides.length; slides[cur].classList.add("on");
      Array.prototype.forEach.call(dotsBox.children, function (b, k) { b.setAttribute("aria-current", String(k === cur)); });
    };
    Array.prototype.forEach.call(slides, function (s, k) {
      s.style.backgroundImage = "url('" + asset(s.getAttribute("data-img")) + "')";
      var b = el("button"); b.type = "button"; b.setAttribute("aria-label", (k + 1) + "번째 사진"); b.setAttribute("aria-current", String(k === 0));
      b.addEventListener("click", function () { go(k); restart(); }); dotsBox.appendChild(b);
    });
    var restart = function () { if (reduce || slides.length < 2) return; clearInterval(timer); timer = setInterval(function () { go(cur + 1); }, 7000); };
    restart();
  }

  // 이번 주일 말씀 (최신 주보)
  var twS = document.getElementById("tw-sermon");
  if (twS && NEWS.length) {
    var w = NEWS[0];
    twS.querySelector(".k").textContent = fmtDate(w.date) + " 말씀";
    twS.querySelector("h3").textContent = w.sermon ? w.sermon.title : "이번 주 주보";
    twS.querySelector(".meta").textContent = w.sermon ? [w.sermon.ref, w.sermon.preacher].filter(Boolean).join(", ") : "";
    var ul2 = twS.querySelector("ul");
    (w.notices || []).filter(function (n) { var m = noticeParts(n); return m && !/^(환영|성경 읽기 안내)$/.test(m[0]); }).slice(0, 3).forEach(function (n) {
      var m = noticeParts(n), li = el("li"); li.appendChild(el("b", null, m[0])); li.appendChild(document.createTextNode(m[1].replace(/\*\*/g, ""))); ul2.appendChild(li);
    });
  }
  // 최신 목회 칼럼
  var twC = document.getElementById("tw-column");
  if (twC && COLUMNS.length) {
    var c = COLUMNS[0];
    twC.querySelector(".k").textContent = "목회 칼럼, " + ymd(c.date);
    twC.querySelector("h3").textContent = c.title;
    twC.querySelector(".meta").textContent = c.author || "";
    var first = c.body.filter(function (p) { return p.indexOf("## ") !== 0; }).slice(0, 2).join(" ").replace(/\*\*/g, "").replace(/\n/g, " ");
    twC.querySelector(".excerpt").textContent = first;
  }
  // 게시판 최신 글
  var lp = document.getElementById("latest-posts");
  if (lp) POSTS.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 4).forEach(function (p) {
    var li = el("li"), a = el("a"); a.href = "board.html#post-" + p.id;
    a.appendChild(el("span", "cat" + (p.category === "선교 편지" ? " mission" : ""), p.category));
    a.appendChild(el("span", "lt", p.title)); a.appendChild(el("span", "ld", p.date.slice(5).replace("-", ".")));
    li.appendChild(a); lp.appendChild(li);
  });
  // 최근 주보 목록
  var lb = document.getElementById("latest-bulletins");
  if (lb) NEWS.slice(0, 4).forEach(function (w) {
    var li = el("li"), a = el("a"); a.href = "news.html#w-" + w.date;
    a.appendChild(el("span", "lt", fmtDate(w.date))); a.appendChild(el("span", "ld", w.sermon ? w.sermon.title : ""));
    li.appendChild(a); lb.appendChild(li);
  });
  // 최근 앨범
  var ra = document.getElementById("recent-albums");
  if (ra) ALBUMS.slice(0, 4).forEach(function (a) {
    var link = el("a"); link.href = "gallery.html#a-" + albumKey(a);
    var im = el("img"); im.src = asset(a.photos[0]); im.alt = ""; im.loading = "lazy"; link.appendChild(im);
    link.appendChild(el("span", "album-title", a.title)); link.appendChild(el("span", "album-date", ymd(a.date)));
    ra.appendChild(link);
  });

  // 열린 주보·칼럼으로 바로 가기 (news.html#w-날짜, column.html#c-날짜)
  var target = location.hash && document.getElementById(location.hash.slice(1));
  if (target && target.tagName === "DETAILS") {
    Array.prototype.forEach.call(target.parentNode.children, function (x) { if (x.tagName === "DETAILS") x.open = false; });
    target.open = true; setTimeout(function () { target.scrollIntoView({ block: "start" }); }, 60);
  }

  // 하위 페이지 탭: 지금 보고 있는 부분 표시
  var tabs = document.querySelectorAll(".tabs a[href*='#']");
  if (tabs.length) {
    var mark = function () {
      var h = location.hash || tabs[0].getAttribute("href").replace(/^[^#]*/, "");
      Array.prototype.forEach.call(tabs, function (t) { t.setAttribute("aria-current", String(t.getAttribute("href").replace(/^[^#]*/, "") === h)); });
    };
    mark(); window.addEventListener("hashchange", mark);
  }

  /* ---------- 다음 모임 ---------- */
  var nName = document.getElementById("next-name");
  if (nName) {
    var EVENTS = [
      { name: "주일예배와 주일학교", days: [0], h: 13, m: 30, dur: 90, place: "165 Main St. Little Ferry" },
      { name: "새벽기도회", days: [1, 2, 3, 4, 5], h: 6, m: 0, dur: 60, place: "Zoom 온라인" },
      { name: "금요기도회", days: [5], h: 20, m: 30, dur: 90, place: "Zoom 온라인" }
    ];
    var DAY = ["주일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"];
    var nyNow = function () {
      var o = {}; new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
      return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday) * 1440 + parseInt(o.hour, 10) * 60 + parseInt(o.minute, 10);
    };
    var fmt = function (h, m) { var ap = h < 7 ? "새벽" : h < 12 ? "오전" : (h < 18 ? "오후" : "저녁"); return ap + " " + (h % 12 === 0 ? 12 : h % 12) + ":" + (m < 10 ? "0" + m : m); };
    var update = function () {
      var now = nyNow(), WEEK = 10080, best = null;
      EVENTS.forEach(function (e) { e.days.forEach(function (d) {
        var diff = d * 1440 + e.h * 60 + e.m - now; if (diff < -e.dur) diff += WEEK;
        var live = diff <= 0 && diff > -e.dur, key = live ? -1 : diff;
        if (!best || key < best.key) best = { key: key, e: e, d: d, diff: diff, live: live };
      }); });
      var pill = document.getElementById("next-pill"), when;
      if (best.live) { pill.textContent = "지금 진행 중"; pill.className = "pill live"; when = fmt(best.e.h, best.e.m) + " 시작"; }
      else {
        pill.textContent = "다음 모임"; pill.className = "pill";
        var dd = (best.d - Math.floor(now / 1440) + 7) % 7; if (dd === 0 && best.diff > WEEK - 1440) dd = 7;
        when = (dd === 0 ? "오늘" : dd === 1 ? "내일" : DAY[best.d]) + " " + fmt(best.e.h, best.e.m);
      }
      nName.textContent = best.e.name;
      document.getElementById("next-when").textContent = when;
      document.getElementById("next-place").textContent = best.e.place;
    };
    try { update(); setInterval(update, 60000); } catch (e) {}
  }

  /* ---------- 복사 버튼 ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".copy"), function (b) {
    b.addEventListener("click", function () {
      var t = b.getAttribute("data-copy");
      try { navigator.clipboard.writeText(t).then(function () { b.textContent = "복사됨"; setTimeout(function () { b.textContent = "복사"; }, 1600); }, function () { b.textContent = "직접 복사해 주세요"; }); }
      catch (e) { b.textContent = "직접 복사해 주세요"; }
    });
  });
})();
