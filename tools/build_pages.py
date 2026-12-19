#!/usr/bin/env python3
"""새 홈페이지 페이지 만들기.
사용: python3 tools/build_pages.py new   → /new/ 미리보기 (데이터·사진은 ../ 에서 읽음)
      python3 tools/build_pages.py root  → 실제 홈페이지 자리(맨 위 폴더)에 만들기
페이지 틀(메뉴·바닥글)은 new/assets/site.js, 모양은 new/assets/site.css·content.css 에 있습니다."""
import sys, os

MODE = sys.argv[1] if len(sys.argv) > 1 else "new"
R = "../" if MODE == "new" else ""          # 데이터·사진 위치
A = "assets/" if MODE == "new" else "assets/"
OUT = "new" if MODE == "new" else "."
V = "20261219"

def head(title, desc, page, extra=""):
    canon = "https://mijuchurchnj.org/" + ("" if page == "index" else page + ".html")
    robots = '<meta name="robots" content="noindex">\n' if MODE == "new" else ""
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
{robots}<meta name="description" content="{desc}">
<link rel="canonical" href="{canon}">
<link rel="icon" type="image/png" href="{R}favicon.png">
<link rel="apple-touch-icon" href="{R}images/apple-touch-icon.png">
<link rel="manifest" href="{R}manifest.webmanifest">
<meta name="apple-mobile-web-app-title" content="미주제일교회">
<meta name="theme-color" content="#1f3047">
<meta property="og:type" content="website">
<meta property="og:site_name" content="미주제일장로교회">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{canon}">
<meta property="og:image" content="https://mijuchurchnj.org/images/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="ko_KR">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=IBM+Plex+Sans+KR:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{A}content.css?v={V}">
<link rel="stylesheet" href="{A}site.css?v={V}">
{extra}</head>
<body data-page="{page}">
<header id="site-head"></header>
"""

def tail(data=("news", "columns", "posts", "albums"), extra=""):
    files = {"news": "bulletin/news.js", "columns": "columns/columns.js", "posts": "board/posts.js", "albums": "gallery/albums.js"}
    s = '\n<footer id="site-foot"></footer>\n'
    s += f'<script>window.ROOT = "{R}";</script>\n'
    for d in data:
        s += f'<script src="{R}{files[d]}?v={V}"></script>\n'
    s += f'<script src="{A}site.js?v={V}"></script>\n' + extra + "</body>\n</html>\n"
    return s

def page_head(title, sub, tabs, img="images/hero/bible.jpg"):
    t = "".join(f'<a href="{h}"{" aria-current=\"true\"" if cur else ""}>{n}</a>' for n, h, cur in tabs)
    return f"""<div class="page-head" style="--ph: url('/{img}')">
  <div class="in">
    <h1>{title}</h1>
    <p>{sub}</p>
    <nav class="tabs" aria-label="{title} 하위 메뉴">{t}</nav>
  </div>
</div>
"""

ICON = {
 "clock": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
 "paper": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h7M9 8h3"/></svg>',
 "pen": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13 7l4 4"/></svg>',
 "pin": '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
}

# ---------------- 메인 ----------------
REDIRECT = """<script>
/* 예전 한 페이지 홈페이지의 주소(#post-, #news 등)로 들어오면 새 페이지로 보내기 */
(function () {
  var h = location.hash.slice(1); if (!h) return;
  var map = { about: "about.html", mission: "about.html#mission", pastor: "about.html#pastor", visit: "about.html#visit",
    worship: "worship.html", newcomers: "worship.html#newcomers", offering: "worship.html#offering",
    column: "column.html", news: "news.html", board: "board.html", gallery: "gallery.html" };
  if (h.indexOf("post-") === 0) location.replace("board.html#" + h);
  else if (map[h]) location.replace(map[h]);
})();
</script>
"""

home = head("미주제일장로교회", "뉴저지 리틀페리의 한인 장로교회. 주일예배 오후 1시 30분. 예배 안내, 목회 칼럼, 교회소식", "home", REDIRECT) + f"""
<main>
  <div class="hero2">
    <div class="slide s1 on" data-img="images/hero/bible.jpg" role="img" aria-label="올리브 가지가 놓인 펼쳐진 성경"></div>
    <div class="slide s2" data-img="images/hero/cross.jpg" role="img" aria-label="따뜻한 빛 속의 십자가"></div>
    <div class="in">
      <p class="year">2026 교회 표어</p>
      <h1><span class="restart">Restart!</span>여호와를 기뻐하는 것이 우리의 힘이라</h1>
      <p class="ref">느헤미야 8장 10절</p>
      <div class="acts">
        <a class="btn2 gold" href="worship.html">예배 안내</a>
        <a class="btn2 line" href="worship.html#newcomers">처음 오셨나요?</a>
      </div>
    </div>
    <div class="dots" role="group" aria-label="첫 화면 사진 고르기"></div>
  </div>

  <div class="quick">
    <div class="panel">
      <div class="next2" aria-live="polite"><span class="pill" id="next-pill">다음 모임</span><strong id="next-name">주일예배와 주일학교</strong><span class="muted" id="next-when">매주 주일 오후 1:30</span><span class="muted" id="next-place">165 Main St. Little Ferry</span></div>
      <ul>
        <li><a href="worship.html">{ICON['clock']}<span><b>예배 안내</b><span>주일 오후 1시 30분</span></span></a></li>
        <li><a href="news.html">{ICON['paper']}<span><b>이번 주 주보</b><span>말씀과 교회 소식</span></span></a></li>
        <li><a href="column.html">{ICON['pen']}<span><b>목회 칼럼</b><span>담임목사 글</span></span></a></li>
        <li><a href="about.html#visit">{ICON['pin']}<span><b>오시는 길</b><span>Little Ferry, NJ</span></span></a></li>
      </ul>
    </div>
  </div>

  <section class="block" aria-labelledby="h-week">
    <div class="wrap2">
      <div class="bhead"><h2 id="h-week">이번 주일</h2><a class="more" href="news.html">지난 주보 보기</a></div>
      <div class="thisweek">
        <article class="tw-card tw-sermon" id="tw-sermon">
          <p class="k">주일 말씀</p>
          <h3>이번 주 말씀</h3>
          <p class="meta"></p>
          <ul></ul>
          <a class="go" href="news.html">주보와 교회 소식 보기</a>
        </article>
        <article class="tw-card" id="tw-column">
          <p class="k">목회 칼럼</p>
          <h3>목회 칼럼</h3>
          <p class="meta"></p>
          <p class="excerpt"></p>
          <a class="go" href="column.html">칼럼 읽기</a>
        </article>
      </div>
    </div>
  </section>

  <section class="block tint" aria-labelledby="h-times">
    <div class="wrap2">
      <div class="bhead"><h2 id="h-times">예배 시간</h2><a class="more" href="worship.html">예배 안내 전체</a></div>
      <div class="times">
        <div><b>주일예배</b><span class="t">오후 1:30</span><span class="w">2층 본당, 주일학교 같은 시간</span></div>
        <div><b>새벽기도회</b><span class="t">오전 6:00</span><span class="w">월요일~금요일, Zoom 온라인</span></div>
        <div><b>금요기도회</b><span class="t">저녁 8:30</span><span class="w">금요일, Zoom 온라인</span></div>
      </div>
    </div>
  </section>

  <section class="block" aria-label="교회 소식과 주보">
    <div class="wrap2 split">
      <div>
        <div class="bhead"><h2>교회 게시판</h2><a class="more" href="board.html">게시판 가기</a></div>
        <ul class="latest" id="latest-posts"></ul>
      </div>
      <div>
        <div class="bhead"><h2>최근 주보</h2><a class="more" href="news.html">주보 전체</a></div>
        <ul class="latest" id="latest-bulletins"></ul>
      </div>
    </div>
  </section>

  <section class="block tint" aria-labelledby="h-album">
    <div class="wrap2">
      <div class="bhead"><h2 id="h-album">교회 앨범</h2><a class="more" href="gallery.html">갤러리 가기</a></div>
      <div class="recent-albums" id="recent-albums"></div>
    </div>
  </section>
</main>
"""
PROMO_SRC = open("index.html", encoding="utf-8").read() if MODE == "new" else open("tools/promo.html", encoding="utf-8").read()
if MODE == "new":
    a = PROMO_SRC.index("<!-- ===== 행사 안내 창"); b = PROMO_SRC.index("</body>")
    promo = PROMO_SRC[a:b].replace('href="#visit"', 'href="about.html#visit"')
    open("tools/promo.html", "w", encoding="utf-8").write(promo)
else:
    promo = PROMO_SRC
home += tail(extra=promo)

# ---------------- 교회 소개 ----------------
about = head("교회 소개 | 미주제일장로교회", "미주제일장로교회 소개, 사명 선언문, 담임목사, 오시는 길", "about") + page_head("교회 소개", "개혁주의 신앙과 생활을 바탕으로 성경적이고 복음적인 건강한 교회", [("인사말과 비전", "#greeting", True), ("사명 선언문", "#mission", False), ("담임목사", "#pastor", False), ("오시는 길", "#visit", False)]) + f"""
<main class="page"><div class="wrap2">
  <section class="part" id="greeting">
    <h2>인사말과 비전</h2>
    <div class="about-grid">
      <div>
        <p class="lede">미주제일장로교회는 재미한인예수교장로회 고신 교단(KPCA)에 속한 교회로써 개혁주의 신앙과 생활을 바탕으로 성경적이고 복음적인 건강한 교회가 되기 위해 달려가는 교회입니다.</p>
        <p class="lede">특별히 하나님 중심, 성경 중심, 교회 중심의 신앙생활 원리를 가지고 은혜와 감격이 넘치는 예배, 회복과 치유를 경험하는 공동체, 민족과 열방을 위해 영혼구원 사명을 감당하는 교회가 되기를 꿈꾸며 달려가는 교회입니다.</p>
      </div>
      <div class="principles" aria-label="신앙생활의 원리">
        <div><h3>하나님 중심</h3><p>모든 삶의 중심에 하나님을 모십니다</p></div>
        <div><h3>성경 중심</h3><p>말씀을 신앙과 생활의 기준으로 삼습니다</p></div>
        <div><h3>교회 중심</h3><p>그리스도의 몸 된 공동체를 세워 갑니다</p></div>
      </div>
    </div>
    <div class="dreams">
      <div><h3>은혜와 감격이 넘치는 예배</h3><p>예배가 살아 있는 교회</p></div>
      <div><h3>회복과 치유를 경험하는 공동체</h3><p>서로 품고 세워 주는 교회</p></div>
      <div><h3>영혼구원 사명을 감당하는 교회</h3><p>민족과 열방을 향해 나아가는 교회</p></div>
    </div>
  </section>

  <section class="part mission" id="mission">
    <h2>사명 선언문</h2>
    <blockquote>“사람들을 예수 그리스도께로 인도하여, 예수 그리스도의 성숙한 제자로 훈련하고, 세상을 변화시키기 위하여 파송한다.”</blockquote>
    <div class="steps">
      <div><b>인도</b><p>예수 그리스도께로</p></div>
      <div><b>훈련</b><p>성숙한 제자로</p></div>
      <div><b>파송</b><p>세상을 변화시키기 위하여</p></div>
    </div>
  </section>

  <section class="part" id="pastor">
    <h2>담임목사와 섬기는 사람들</h2>
    <div class="pastor">
      <img class="portrait" src="{R}images/pastor.jpg?v=2" alt="양영철 담임목사" width="640" height="800">
      <div>
        <h3>양영철 <small>담임목사</small></h3>
        <p class="lede">양영철 담임 목사님은 고려신학대학원(한국)에서 목회학(M. div)을, 풀러신학교(미국)에서 목회상담학을 공부하시고, 학생신앙운동(SFC) 사역을 13년간 하셨습니다. 2006년 미국에 오셔서 현재까지 저희 교회를 섬기고 계십니다.</p>
        <ul class="cv">
          <li><span>학력</span><span>고려신학대학원 목회학(M.Div.)</span></li>
          <li><span></span><span>풀러신학교 목회상담학</span></li>
          <li><span>사역</span><span>학생신앙운동(SFC) 사역 13년</span></li>
          <li><span>현재</span><span>2006년부터 미주제일장로교회 담임</span></li>
        </ul>
        <h3 style="font-size:18px;margin:32px 0 10px">섬기는 사람들</h3>
        <ul class="cv">
          <li><span>담임목사</span><span>양영철 <span class="muted">Youngcheol Yang</span></span></li>
          <li><span>전도사</span><span>조재희 <span class="muted">Jaehee Cho</span></span></li>
          <li><span>시무장로</span><span>이보식 <span class="muted">Bosik Lee</span></span></li>
        </ul>
      </div>
    </div>
  </section>

  <section class="part" id="visit">
    <h2>오시는 길과 연락처</h2>
    <div class="visit">
      <div class="card">
        <h3>교회 주소</h3>
        <p class="addr">165 Main St.<br>Little Ferry, NJ 07643</p>
        <a class="btn solid" href="https://www.google.com/maps/search/?api=1&amp;query=165+Main+St+Little+Ferry+NJ+07643">구글 지도에서 보기</a>
      </div>
      <div class="card">
        <h3>연락처</h3>
        <ul class="contact">
          <li><span>전화</span><span><a href="tel:+12016992889">(201) 699-2889</a> <button class="copy" type="button" data-copy="(201) 699-2889">복사</button></span></li>
          <li><span>이메일</span><span><a href="mailto:mijuchurchnj@gmail.com">mijuchurchnj@gmail.com</a> <button class="copy" type="button" data-copy="mijuchurchnj@gmail.com">복사</button></span></li>
          <li><span>주일</span><span>예배와 주일학교 오후 1:30</span></li>
        </ul>
      </div>
    </div>
  </section>
</div></main>
""" + tail(data=())

# ---------------- 예배 ----------------
worship = head("예배 안내 | 미주제일장로교회", "주일예배 오후 1시 30분, 새벽기도회, 금요기도회, 처음 오신 분 안내, 헌금 안내", "worship") + page_head("예배", "주일 오후 1시 30분, 2층 본당에서 함께 예배합니다", [("예배 안내", "#times", True), ("처음 오신 분께", "#newcomers", False), ("헌금 안내", "#offering", False)]) + """
<main class="page"><div class="wrap2">
  <section class="part" id="times">
    <h2>예배 안내</h2>
    <div class="table-scroll">
      <table class="schedule">
        <thead><tr><th scope="col">모임</th><th scope="col">시간</th><th scope="col">장소</th></tr></thead>
        <tbody>
          <tr><td>주일예배<small>Sunday Worship</small></td><td><span class="time">주일 오후 1:30</span></td><td><span class="where">2층 본당</span></td></tr>
          <tr><td>주일학교<small>Sunday School</small></td><td><span class="time">주일 오후 1:30</span></td><td><span class="where">교회</span></td></tr>
          <tr><td>목장 모임<small>Small Groups</small></td><td><span class="time">주일 예배 후</span></td><td><span class="where">친교실</span></td></tr>
          <tr><td>새벽기도회<small>Early Morning Prayer</small></td><td><span class="time">월–금 오전 6:00</span></td><td><span class="where zoom">Zoom 온라인</span></td></tr>
          <tr><td>금요기도회<small>Friday Prayer</small></td><td><span class="time">금요일 저녁 8:30</span></td><td><span class="where zoom">Zoom 온라인</span></td></tr>
        </tbody>
      </table>
    </div>
    <p class="note">온라인 기도회 Zoom 접속 정보는 교회로 문의해 주세요. 전화 (201) 699-2889</p>
  </section>

  <section class="part" id="newcomers">
    <h2>처음 오신 분께</h2>
    <div class="welcome">
      <div>
        <p class="lede">미주제일장로교회에 오신 것을 진심으로 환영합니다. 처음 오시는 길이 낯설지 않도록 성도들이 반갑게 맞이하겠습니다.</p>
        <ol>
          <li><div><b>주일 오후 1시 30분, 예배에 오세요</b><span>조금 일찍 오시면 안내해 드립니다.</span></div></li>
          <li><div><b>예배 후 친교에 함께해 주세요</b><span>처음 오신 분들은 예배가 끝난 후 목사님과 함께 친교를 나눕니다.</span></div></li>
          <li><div><b>자녀와 함께 오셔도 좋습니다</b><span>주일학교가 같은 시간에 모입니다.</span></div></li>
        </ol>
      </div>
      <div class="en" lang="en">
        <h3>Welcome</h3>
        <p>First Korean Presbyterian Church is a Reformed congregation of the Korean Presbyterian Church in America (KPCA), Kosin, in Little Ferry, New Jersey. Sunday worship is held at 1:30 PM, with Sunday School at the same hour. Everyone is welcome.</p>
      </div>
    </div>
  </section>

  <section class="part" id="offering">
    <h2>헌금 안내</h2>
    <div class="offering">
      <div class="card zelle">
        <h3>Zelle로 드리기</h3>
        <p class="muted" style="margin:0">받는 사람(Recipient)에 아래 교회 이메일을 입력해 주세요.</p>
        <p class="to">mijuchurchnj@gmail.com <button class="copy" type="button" data-copy="mijuchurchnj@gmail.com">복사</button></p>
        <ol>
          <li>사용하시는 은행 앱에서 Zelle을 엽니다.</li>
          <li>받는 사람에 <b>mijuchurchnj@gmail.com</b>을 입력합니다.</li>
          <li>받는 사람 이름이 교회로 표시되는지 확인한 뒤 금액을 입력합니다.</li>
          <li>메모란에 성함과 헌금 종류를 적고 보냅니다.</li>
        </ol>
        <div class="memo">메모 예시: <code>홍길동 십일조</code> <code>홍길동 감사헌금</code> <code>홍길동 선교헌금</code></div>
      </div>
      <div class="card">
        <p class="verse">“각각 그 마음에 정한 대로 할 것이요 인색함으로나 억지로 하지 말지니 하나님은 즐겨 내는 자를 사랑하시느니라”</p>
        <p class="muted" style="margin:0 0 16px">고린도후서 9장 7절</p>
        <p style="margin:0 0 8px">주일예배 때는 입구 헌금함에 넣어 주시기 바랍니다.</p>
        <p style="margin:0 0 16px">체크를 사용하실 경우 <b>payable to FKPCA</b>로 써 주십시오.</p>
        <p class="muted" style="margin:0;font-size:15px">헌금과 관련한 문의는 교회 전화 (201) 699-2889 또는 이메일로 연락해 주세요.</p>
      </div>
    </div>
  </section>
</div></main>
""" + tail(data=())

# ---------------- 말씀 ----------------
column = head("목회 칼럼 | 미주제일장로교회", "양영철 담임목사의 목회 칼럼", "word") + page_head("말씀", "주보에 실리는 담임목사의 목회 칼럼입니다", [("목회 칼럼", "column.html", True)], "images/hero/cross.jpg") + """
<main class="page"><div class="wrap2">
  <section class="part"><div id="column-list"></div></section>
</div></main>
""" + tail(data=("columns",))

# ---------------- 교회소식 ----------------
news = head("주보 | 미주제일장로교회", "매주 주일 주보와 교회 소식", "news") + page_head("교회소식", "매주 주일 주보와 교회 소식을 올립니다", [("주보", "news.html", True), ("게시판", "board.html", False)]) + """
<main class="page"><div class="wrap2">
  <section class="part">
    <div id="news-list"></div>
    <p class="note">2026년 8월 이전 주보는 <a href="https://fkpca.tistory.com/category/%EA%B5%90%ED%9A%8C%20%EC%86%8C%EC%8B%9D/%EA%B5%90%ED%9A%8C%20%EC%A3%BC%EB%B3%B4">교회 블로그</a>에서 보실 수 있습니다.</p>
  </section>
</div></main>
""" + tail(data=("news",))

board = head("게시판 | 미주제일장로교회", "공지, 선교사님 편지, 교회 자료", "board") + page_head("교회소식", "공지, 선교사님 편지, 교회 자료를 올립니다", [("주보", "news.html", False), ("게시판", "board.html", True)]) + """
<main class="page"><div class="wrap2">
  <section class="part">
    <div class="albums" id="board-cats" role="group" aria-label="게시판 분류"></div>
    <div id="board-list"></div>
  </section>
</div></main>
""" + tail(data=("posts",))

gallery = head("갤러리 | 미주제일장로교회", "미주제일장로교회 행사와 예배 사진", "gallery") + page_head("갤러리", "함께 예배하고 교제한 시간들", [("교회 앨범", "gallery.html", True)]) + """
<main class="page"><div class="wrap2">
  <section class="part">
    <div class="albums" id="albums" role="group" aria-label="연도 선택"></div>
    <div class="album-head" id="album-head" hidden></div>
    <div class="grid" id="gallery-grid"></div>
  </section>
</div></main>
""" + tail(data=("albums",))

pages = {"index.html": home, "about.html": about, "worship.html": worship, "column.html": column, "news.html": news, "board.html": board, "gallery.html": gallery}
for name, html in pages.items():
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(html)
print("만든 페이지:", ", ".join(pages), "→", OUT)
