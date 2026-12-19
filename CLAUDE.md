# 미주제일장로교회 홈페이지 (mijuchurchnj.org) 관리 규칙

정적 사이트(GitHub Pages). 담임목사(양영철 목사)가 보내는 자료를 Claude가 반영해 main에 push 한다.

## 파일 위치
- 여러 페이지 홈페이지: `index.html`(메인), `about.html`, `worship.html`, `column.html`, `news.html`, `board.html`, `gallery.html`.
  이 HTML 파일들은 직접 고치지 말고 `tools/build_pages.py`를 고친 뒤 `python3 tools/build_pages.py root` 로 다시 만든다.
- `assets/site.js` — 메뉴·바닥글·화면 그리기, `assets/site.css`·`assets/content.css` — 모양.
- `tools/promo.html` — 메인 화면의 행사 안내 창(팝업). 고친 뒤 build_pages.py root 다시 실행.
- `new/` — 예전 미리보기 주소. 지금은 메인으로 넘겨 주기만 한다.
- `bulletin/news.js` — 주보/교회소식 데이터 (`window.NEWS`, 최신 주가 맨 위).
- `bulletin/` — 주보 이미지 (`YYYY-MM-DD-1.jpg`, `-2.jpg`)
- `columns/columns.js` — 목회 칼럼 (`window.COLUMNS`, 날짜가 미래면 그날까지 자동 숨김)
- `board/posts.js` — 게시판 (분류: 공지·선교 편지·자료·나눔, pinned 가능, 미래 날짜 자동 숨김)
- `gallery/albums.js` + `gallery/<날짜-이름>/NN.jpg` — 갤러리 앨범(최신순, 사진은 긴 변 1600px로 줄임)
- `CNAME` — 도메인 파일. 절대 지우지 말 것.

## 교회소식(주보) 작성 규칙 — 담임목사 지시
- 넣는 것: 주일 말씀(제목·본문·설교자), 교회 소식 항목, **교우 동정(이름 포함 가능)**, **행사(월별 행사)**, 금주의 성경 읽기, 주보 이미지.
- 빼는 것: **안내위원, 대표기도, 중보기도** (주보에 있어도 교회소식 글에는 넣지 않음).
- 기도제목·목회 칼럼(NOTE)은 교회소식 글에 넣지 않는다.
- **주보를 올릴 때 주보의 NOTE 칼럼은 목회 칼럼(`columns/columns.js`)에 그 주일 날짜로 함께 올린다** (작성자: 양영철 목사, 같은 제목이 이미 있으면 중복하지 않음).
- 환우(입원·수술·투병) 이름이 주보에 실리면 홈페이지에 넣기 전에 담임목사에게 확인한다.
- 예배 안내 칸의 변동 사항(예: 금요기도회 쉼)은 교회 소식 항목으로 한 줄 추가한다.

## 기타
- 성경 장·절, 인용, 날짜(요일)는 확인 후 반영하고 의심되면 담임목사에게 확인 요청.
- 어린이 얼굴·이름, 선교사 정보 공개는 담임목사 확인 후.
