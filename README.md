## V317 — Eternal COLOR CAP SHEET 영역 단순화
- 도형·박스·컬러 요소·구조 도식·포인트 목록 제거. 텍스트 3줄(제목·카피·설명)만 남김.
- 첨부 영상(`media/eternal-capsheet.mp4` 약 0.7MB, 음성 제거 / 포스터 `eternal-capsheet-poster.jpg`)을 배경으로 은은하게 재생: 불투명도 .5 + 단색 어두운 오버레이(.5), 음소거·반복, 화면에 보일 때만 재생. 로딩 실패 시 기존 배경색(#08080a) 유지.
- 수정 파일: assets/px-eternal.js, assets/px-eternal.css, assets/products-eternal.js, assets/product-page.js

## V316 — Miracle Eternal 인터랙션·콘텐츠
- 필름 부착(PPF Coverage) 인터랙션을 Clear 의 `assets/px-ppf.js` 그대로 재사용(Eternal 은 `ppfCap` 옵션으로 컬러캡시트 층만 추가). Clear 는 출력 결과까지 V315 와 동일.
- Eternal 필름: 투명 PPF 패널 뒤에 컬러캡시트 층이 함께 날아오고, 부착이 끝나면 투명 필름만 남음. 색은 사이트 브랜드 색(#60E0E1) 사용 — 실제 시트 색상은 미확정(확인 필요).
- 기존 WARRANTY 강조 영역 → COLOR CAP SHEET 소개 영역(제목·카피·설명·구조 도식·3가지 포인트). Warranty 정보는 핵심 정보 칸·Warranty 페이지에 그대로.
- 수정 파일: assets/px-ppf.js, assets/px-ppf.css(변경 없음), assets/px-eternal.js, assets/px-eternal.css, assets/product-page.js, assets/products-eternal.js

## V315 — Miracle Eternal 공식 히어로 영상 적용
- 영상 자산 1세트만 사용: `media/eternal-hero.mp4`(원본 1920×1080·5초, 음성 제거·faststart·H.264 재인코딩, 약 0.8MB) + `media/eternal-hero-poster.jpg`(대표 프레임, 4.8초 지점).
- 적용 3곳: ① 메인 OUR PRODUCTS 썸네일(포스터) ② 메인 Eternal 확대 화면(영상 재생, 닫으면 정지·처음 위치로) ③ Eternal 상세 최상단 HERO(자동재생·음소거·반복·재생 버튼 없음).
- 로딩 전·실패 시 포스터 표시. 모바일 상세 HERO 는 차량이 잘리지 않도록 16:9 비율을 유지해 글과 핵심 정보 사이에 배치.
- 수정 파일: V315miraclecoat-integrated-preview.html, assets/product-page.js, assets/products-eternal.js, assets/px-eternal.css. 다른 제품은 변경 없음.

## V314 — Miracle Eternal 제품 페이지 수정
- Six reasons: Miracle Clear 와 동일한 문구·이미지·순서(`sixMedia`, `whys` 를 Clear 데이터에서 그대로 사용). 소제목만 Eternal 고유.
- 별도 Back sheet / COLOR CAP SHEET 항목·섹션 제거 → THICKNESS 칸 안에 `COLOR CAP SHEET INCLUDED` 텍스트 버튼으로 통합(핵심 정보 4칸 유지).
- 호버/포커스/클릭(PC), 탭(모바일) 시 필름 단면(Color cap sheet 층만 강조)과 설명 문구 표시. Esc·바깥 클릭으로 닫힘. 스크롤 잠금 없음.
- 수정 파일: assets/products-eternal.js, assets/px-six.js, assets/product-page.js, assets/px-eternal.js, assets/px-eternal.css (다른 제품 페이지 영향 없음)

## V313
- TBC cleanup: no "[TBC]" / "to be provided" text is visible on public pages any more. Notes backed by other project data lost only the marker ("Registered by your installer", "Wet install", "ΔE<1 batch to batch"). Notes/answers with no source (Clear Satin "Non-yellowing" and care FAQ, Phantom "Fade resistant", "Including topcoat", Vision FAQ x2, Dealer FAQ "Which countries…", About Us two descriptions) are hidden, not invented; they are listed in docs/HANDOVER_V313.md section 11. About map note now reads "Illustrative map". Warranty page items still unconfirmed show only with ?review.
- Clear Satin finish Matte -> Satin (product data, page, card, main panel, warranty row, dealer portal table/card, dealer shop tag, support/about copy). ColorShield "Matte" (real colour finish) and the Find Your Finish gloss/matte demo are intentionally unchanged.
- Warranty page: Miracle Eternal "Unlimited" added as its own row and stat; lede states 10 years for Clear/Satin/Phantom/ColorShield, Unlimited for Eternal, 1 year for Vision. No other terms added.
- NEW V313terms.html (structure only, DRAFT banner, 10 sections of [CONFIRM] markers, no legal text). Dealer signup, dealer checkout and dealer footer Terms links now open it.
- Analytics: GA4_ID is empty (no collection). Added guards: placeholder IDs (G-XXXXXXXXXX) and local/non-production hosts never load GA (override: MC_CONFIG.ALLOW_NON_PRODUCTION).
- Domain/email: not changed (needs company confirmation). noindex: unchanged on all pages. Both documented in docs/HANDOVER_V313.md.
- Eternal compare slider placeholders use the same IMAGE PLACEHOLDER style (2400x1350). Mobile cookie banner made more compact. Dealer area: "(TBC)" wording removed from visible labels.
- docs/: new HANDOVER_V313.md; other docs updated (originals kept).
- Package note: dev screenshots in shots/ (5 PNG, unreferenced) are not included in this ZIP to stay under 400 MiB; they remain in V312.

## V312
- NEW page V312product-miracle-eternal.html (Miracle Eternal, Clear PPF). Linked from the main OUR PRODUCTS Eternal panel ("View product page"), the PRODUCTS dropdown, mobile menu and footer on all public pages.
- Specs reuse the registered Miracle Coat (Clear 8 / 7.8 MIL) data in products-data.js: Thickness 7.8 MIL, Finish Gloss, UV protection 99%. No numbers were invented. Added: Back sheet = color cap sheet (for easier cutting and handling); Warranty = Unlimited (no term/scope stated).
- COLOR CAP SHEET section and a prominent UNLIMITED WARRANTY section (px-eternal.js / px-eternal.css). The Clear warranty details are not copied. FAQ is hidden (no copy provided).
- No images or video on the page: only "IMAGE PLACEHOLDER / Recommended Image Size" blocks. Hero 1920x1080 (mobile 1080x1350), Color cap sheet 1800x1350 (4:3), Six-reasons panels 1600x1600 (mobile 1080x1350), Gallery 4 x 2000x2000.
- New files: assets/products-eternal.js, assets/px-eternal.js, assets/px-eternal.css. Edited: product-page.js, px-six.js (placeholder-aware), main page, 15 public pages (menu/footer links).
- Not changed: main-page Eternal panel image/video still reuse Clear media (temporary); Warranty/Support pages do not list Eternal.

## V311
- Public site: Miracle Clear 8&9 -> "Miracle Clear" (one product in menus, footer, main list, support, warranty, pre-login Dealer Information). Inside the Miracle Clear detail page the two options read "Miracle Coat" (7.8 MIL) and "Miracle Coat Plus" (8.8 MIL).
- Dealer Portal (after login) only: "Miracle Clear 8mil" (id coat) / "Miracle Clear 9mil" (id plus) in Shop, product pages, cart, orders, warranty, claims. Product ids, prices and order data are unchanged.
- Categories: "... Series" -> "Clear PPF / Color PPF / Black PPF / Windshield PPF" (KO: 클리어 PPF ...).
- Main OUR PRODUCTS order: Clear, Clear Satin, ColorShield, Phantom, Vision, Eternal. Footer product list follows the same order.

## V310
- Product names: Miracle Coat / Coat Plus -> Miracle Clear 8&9 (7.8 / 8.8 MIL options), Miracle M -> Miracle Clear Satin, new Miracle Eternal (main product list + menus only; no product page yet). ColorShield / Phantom / Vision unchanged. File names and URL slugs (product-miracle-coat.html, product-miracle-m.html) are unchanged.
- Product families replace "Paint / Glass Protection Film" in menus, mobile menu, main list, support cards, product data: Clear (Clear 8&9, Clear Satin, Eternal) / Color (ColorShield) / Black (Phantom) / Windshield (Vision).
- Main product gallery now has 6 panels; #eternal opens the Eternal panel (it reuses the Clear 8&9 image/video until Eternal assets exist).
- Dealer Portal and Admin: every "Public Website" / "Back to Main Site" button now reads "Home".

# V309 변경 요약 (V308 → V309)
1. 공통 푸터: 공개 15페이지 동일. Brand(About Us·Support·Find Installer) / Products(5개 제품) / Explore(Technology·Warranty·Dealer Information·Dealer Login) / Social. SUPPORT 는 BRAND 아래.
2. 푸터 최하단: © MiracleCoat Inc. All Rights Reserved. + Privacy Policy + Cookie Settings(기존 동작 그대로). 본문 컬럼에서는 제거. 정책 페이지·URL 유지.
3. 목업/비공식/임시 표시 제거: 우하단 배지, 푸터 문구, 페이지 제목·메타 설명, "Placeholder copy" 태그, 로그인 전 화면의 "Design mockup" 접두어 등(공개 17페이지). 서버 미연결 사실 안내는 문구만 정리해 유지.
4. Miracle Phantom: MATTE → SATIN (버튼·설명·접근성 문구). 프레임 150장 중 150번이 SATIN 이며 버튼이 해당 끝 프레임으로 이동. 다른 제품 페이지 변경 없음.
5. Dealer Information: 1·2·3·4 단계의 스크롤 연동 등장(스크롤 고정 구간 포함), 티어 카드/단어/섹션 등장 효과 제거 — 처음부터 표시. 
6. Dealer Information(로그인 전): Order guide (PDF) / Install guide (PDF) 링크 제거. 딜러 포털 자료·PDF 파일은 그대로.
7. 읽기 진행 막대: assets/reading-progress.js — 공개 17페이지, 상단 2px, 숫자·글자 없음. 문서 전체 높이 기준, 높이 변화(이미지·영상·글꼴) 자동 반영, 뒤로 가기(pageshow)·페이지 이동 시 재계산.

# V308 변경 요약 (V307 → V308) — 상단 메뉴 재조정
- 상단 메뉴: BRAND → PRODUCTS → TECHNOLOGY → WARRANTY → DEALER INFORMATION (Dealer Information 은 독립 메뉴 유지, Warranty 바로 오른쪽).
- SUPPORT: 상단 독립 메뉴에서 제거하고 BRAND 하위(About Us · Support · Find Installer)로 복귀. 데스크톱·모바일 동일.
- 15개 공개 페이지의 헤더 메뉴만 수정. Support 페이지 내용·URL 및 다른 페이지·기능 변경 없음.

# V307 변경 요약 (V306 → V307) — 일반 딜러 Orders / Warranty / Claims 정보 구조 개선
- 범위: 일반 딜러 계정의 Orders·Warranty·Claims 3개 화면(assets/dealer-area.js 의 해당 함수, assets/dealer-area.css 끝부분). 대시보드·Admin·공개 사이트·기타 화면 변경 없음.
- 공통: 제목 + 한 줄 설명 → 요약 줄(실제 데이터 개수) → 필터·검색 → 목록 → 상세(섹션 구분). 상태 배지 색은 기존 statusCls 그대로. 모바일은 표를 카드형 세로 목록으로, 행을 누르면 상세로 이동 + "← 목록" 링크.
- Orders: 요약(전체·진행 중·배송 완료·요청 중), 표에 "Order status"와 "Payment"를 별도 열로 분리(결제는 외곽선 배지), 취소/환불 요청은 목록·상세 양쪽에 표시. 상세: 상태·결제·방법 → 진행 단계 → 액션(주요: Reorder 또는 Pay now / 보조: 인보이스·취소·환불 / 링크: Report a defect) → Items → Shipping → Requests & questions → 이력·테스트 도구.
- Warranty: 요약(등록 차량·Active·Claim open·보증 10년), 상세를 Covered until → 액션 → Vehicle & customer → Film & panels → Related claims(실제 클레임과 연결) → Help 로 정리. 새 보증 정책·기간 추가 없음.
- Claims: 신규 접수 버튼(File a warranty claim / Report a film defect)을 헤더로 분리, 요약, 상태 필터·검색, 상세를 Request → Progress → Response 순서로 구성. 기존 3개 탭과 접수 양식 그대로.
- 기존 데이터·상태값·기능(재주문, 취소/환불 요청, 문의, 인보이스, 클레임 접수, 사진 업로드 안내 등) 유지.

# V306 변경 요약 (V305 → V306) — 모바일 Dealer Portal "Back to Main Site"
- 로그인 후 Dealer Portal 모바일(≤960px) 모든 화면의 헤더 바로 아래에 'Back to Main Site' 버튼(홈 아이콘 + 라벨, 테두리 알약형) 추가. 헤더와 함께 고정되어 메뉴를 열지 않아도 보임.
- 링크: 공개 사이트 메인(V306miraclecoat-integrated-preview.html). 로그인 세션은 그대로 유지.
- 데스크톱 헤더·로그인 전 화면은 변경 없음. 모바일 메뉴 패널 높이는 새 바 높이만큼 보정.
- 변경 파일: assets/dealer-area.js, assets/dealer-area.css

# V305 변경 요약 (V304 → V305) — 메뉴 위치 변경만
- 상단 메뉴 순서: BRAND → PRODUCTS → TECHNOLOGY → WARRANTY → DEALER INFORMATION → SUPPORT
- Dealer Information 을 BRAND 하위에서 제거하고 독립 항목으로 이동(링크: V305dealer-portal.html, 내용·접근 권한 변경 없음).
- 지시한 순서에 따라 SUPPORT 도 BRAND 하위에서 빼 독립 항목으로 맞춤. BRAND 하위 = About Us · Find Installer.
- 모바일 메뉴도 같은 순서. 헤더 스크롤 동작(아래로 내리면 숨김, 올리면 같은 위치로 복귀)은 기존 그대로.

# V304 변경 요약 (V303 → V304)
1. Porsche 반짝임: 회전 중 없음 → 회전이 끝나는 순간 1회(1.4초) 재생 → 멈춤/홀드해도 반복 없음. 되감기(r<0.9) 후 다시 끝까지 가면 다시 1회.
2. G-Class(Find Your Finish) 버튼: 이동 위치 = 인터랙션 시작 위치(차량 무대가 헤더 아래 중앙). 스크롤이 도착한 뒤에만 핸들이 움직임. 첫 진입 안내 동작도 같은 기준.
3. Find Installer 페이지: EN/KR 토글 제거, 영어 고정(저장된 언어값 무시). 다른 페이지 언어 설정은 그대로.
4. Network → Find Installer: 파일명 V304find-installer.html / V304find-installer-by-name.html. 옛 주소(V304network*.html)는 새 주소로 자동 이동(검색어·# 유지).
5. 상단 메뉴: Find Installer 단독 항목 제거 → BRAND 하위(About Us · Support · Find Installer · Dealer Information).
6. 상단 메뉴의 Home 제거(로고 클릭 = 메인). 15개 공개 페이지, 모바일 메뉴 포함.
7. Dealer Information(= 기존 로그인 전 Dealer Portal 안내 페이지, V304dealer-portal.html) BRAND 하위에 추가. Dealer Login / Dealer Portal 버튼 동작은 그대로.

## V303 — 이사 피드백 반영 (Support 4K · G-Class 크기 · 공통 헤더 · Dealer Portal 이동 · Admin 콘솔 · 보고서)
**1. Support 4K** — 원인: 여백 변수 `--gut`이 4K에서 1080px까지 커져 `.sp-in{max-width:1280px;padding:0 var(--gut)}` 안에서 본문 폭이 0이 됨. ≥1921px에서 `max-width:1680px;padding-inline:0` 적용(≤1920px 값은 그대로). 헤드 breadcrumb 좌측도 같은 기준으로 보정.
**2. 메인 하단 G-Class(Find Your Finish, Gloss/Matte)** — 같은 원인으로 4K에서 이미지 폭이 거의 0, FHD에서도 작았음. 무대 열 비율 1.75→2.25fr, 최대 폭 1760→2400px(≥1921px는 패딩 120px 이상으로 별도 지정), 차량 크기 `--cw` 71→104(좌표 `--cl:-2;--ct:-6`로 중심 유지). 글로시/매트 이미지는 같은 프레임·비율이라 두 이미지의 크기·비중이 같음. 모바일 값은 기존 그대로.
**3. 공통 헤더(15개 공개 페이지)** — Home(Brand 왼쪽) · Brand · Products · Technology · Warranty · Find Installer(독립 메뉴, Network 연결 유지) + 우측 Dealer 버튼 1개. 로그인 전 "Dealer Login", 로그인 후 "Dealer Portal"(딜러→딜러 홈, 관리자→Admin) — `assets/site-header.js`. "Back to Main Site"/"Find Installer" 버튼과 헤더 정렬 보정 스크립트 제거. Network 페이지의 EN/KR 전환은 유지하되 메뉴 위치가 같도록 겹쳐 배치. 11페이지×5해상도(4K~1200px) 메뉴 위치 동일 확인. i18n 키 `nav.home`, `nav.find`, `nav.dealerPortal` 추가(EN/KO).
   ※ Dealer Portal 소개(랜딩) 페이지는 이전 헤더 "Dealer Portal" 버튼으로만 연결되어 있었음. 로그인 후 버튼이 딜러 홈으로 가므로 랜딩은 주소로만 열림(Dealer Login 페이지에서 연결하는 것은 결정 필요).
**4. Dealer Portal → 공개 사이트** — 상단 바에 "Public Website" 알약 버튼, 사이드바 최상단 버튼, 모바일 메뉴 최상단 카드, 계정 메뉴·푸터 문구 통일.
**5. Admin / Super Admin** — `V303admin.html`(운영 경로 /admin), `assets/admin.js·admin-data.js·admin.css`. 영문 UI, Admin/Super Admin 분리, 고객 변경 4종(수량 조정 기록·주소 이력·비밀번호 재설정 요청·추천 코드)과 감사 로그. 목업(서버 권한 없음) 한계는 docs/ADMIN_SYSTEM_REQUIREMENTS.md. 테스트 계정 2개 추가(`assets/dealer-test-account.js`, 해시만 포함, role 필드). 로그인·가드가 admin/superadmin 역할 인식.
**6. 보고서** — docs/SITE_COMPLETION_REPORT.md, docs/REMAINING_WORK.md, docs/ADMIN_SYSTEM_REQUIREMENTS.md.
- 삭제된 파일 없음(이전 `dealer-admin-claims` 화면도 유지). 용량: 신규 코드·문서 약 0.03 MiB 증가, ZIP 399.95 MiB(400 MiB 이내). 헤더·스크립트 추가분이 작아 별도 파일 정리 없음.

## V302 — Warranty 페이지 리뉴얼 + 스크롤 유도 요소 정리
**Warranty (V302warranty.html, assets/warranty.css·warranty.js)**
- 구조: Hero(+핵심 수치 3개) → 섹션 이동 바 → Check → Coverage by film(표) → What's covered(Covered/Not covered 2열) → How it works(4단계) → Make a claim → Keep it covered(표) → FAQ.
- 카드·아이콘·탭·타임라인 애니메이션을 제거하고 헤어라인 표/목록으로 통일(좌: 제목, 우: 내용 12열 분할). 블랙·화이트·그레이 톤 유지.
- 정보: 기존 문장은 모두 보존(제거된 것은 타임라인 눈금 라벨 'Install day/Year 5/Year 10'과 단계 원 안 숫자뿐). 필름 5종 설명은 기존 warranty.js 값 그대로 표에 표시. [TBC] 표기와 ?review 검토 모드, 조회 폼(placeholder 결과), 버튼·링크(Warranty_Guide.pdf, sms/mail, data-pending) 그대로.
- 추가된 문구: 히어로 수치 라벨 3개(기존 정보의 재표기: Paint protection film 10 years / Miracle Vision 1 year / Warranty card code 5-digit), 이동 바 라벨, 'Covered'/'Not covered' 열 제목(기존 탭 이름).
**스크롤 유도 요소**
- 표시 위치를 메인 페이지 2곳으로 한정: ① Porsche 회전이 모두 끝난 직후 ② SEMA 섹션 도입부. assets/scroll-cue.js 가 그 구간에서만 chevron 을 표시(그 밖에서는 숨김).
- 메인 Hero 의 'Scroll' 세로선 애니메이션(.vh-cue)과 Porsche 장면의 세로 큐(.cue) 마크업 제거. 나머지 13개 페이지에서 scroll-cue.js 호출 제거.
- 삭제된 파일 없음.

## V301 — Technology · SELF-HEALING 인터랙션: 검정 배경+직선 → 도장면 사진 2장
- 패널(.s1-pan)의 SVG 직선 7개를 제거하고 media/self-healing/healed.webp(매끄러운 상태), scratched.webp(스크래치 상태)로 교체. 두 장 모두 1717×1256(41:30, 패널 비율과 동일), 같은 크롭 기준이라 늘어나거나 잘리지 않음.
- 정렬: 두 원본을 ECC 정합으로 확인(상관 0.9995, 사실상 동일 위치) 후 같은 영역(원본 y 330~1586)을 잘라 사용. scratched 원본 우하단의 워터마크는 크롭 영역 밖.
- 인터랙션: 기존 온도 슬라이더·칩(Scratched/Healed) 로직 그대로. 기존 직선 그룹(#scr)의 불투명도를 쓰던 자리에 scratched 사진을 두어 96°F까지 100% → 106°F에서 0%로 부드럽게 전환(기존 수치 유지).
- 변경 파일: V301technology.html, media/self-healing/ 2개 추가. 삭제된 파일 없음.
- 용량 확보: 기존 PNG 14개를 픽셀 동일하게 무손실 재압축(약 241KB 절감, 메타데이터 없음).

## V300 — 포르쉐 스크롤 인터랙션: 도장면 기준 빛 반사로 교체 (메인 페이지 SECTION 02)
- 원인: 기존 빛은 사진 전체 사각형에 맞춘 고정 다각형(clip-path)을 스크롤 진행도(--hl)로 움직여, 회전하는 실제 차체와 맞지 않았음.
- 도장면 분석: 회전 프레임 150장을 색(푸른 은회색 도장)·밝기·크기 기준으로 분할, 유리창은 창 안쪽 시드에서 채워 제외, 휠·타이어·헤드램프·그릴·배경은 색/밝기로 제외, 문 아래 그림자 같은 어두운 도장면은 포함.
- 마스크: media/porsche-rot/mask/NNN.png (480×270, 홀수 프레임 75장 + 150번 = 76장, 합계 약 89KB). 짝수 프레임은 앞뒤 홀수 마스크의 교집합 사용.
- 동작: #glintCv 캔버스에 빛줄기를 그리고 마스크 밖을 지움. 위치는 현재 프레임의 도장면 좌우 끝 기준(차체에 붙어 이동), 회전 구간 2회 + 정측면 구간(p 0~0.5) 1회. 양 끝에서 빛은 차 밖에 있어 튀거나 사라지지 않음. 움직임 줄이기 설정에서는 표시 안 함.
- 변경 파일: V300miraclecoat-integrated-preview.html(캔버스·CSS·스크립트) + 마스크 76개 추가. 삭제된 파일 없음.

## V299 — 스크롤 유도 아이콘(공용 `assets/scroll-cue.js` 신규)
- 첫 화면 하단에 아래 방향 chevron 하나(배경·테두리·문구 없음), 2.4초 주기의 미세한 상하 움직임(움직임 줄이기 설정이면 정지). 클릭 → 다음 섹션으로 부드럽게 이동(고정 헤더 높이 보정, 다음 섹션이 1.5화면보다 멀면 한 화면만 이동). 스크롤을 시작하면 사라지고 맨 위로 오면 다시 표시. 문서 높이가 화면 이하이거나 페이지 하단이면 표시 안 함. 쿠키 배너가 떠 있는 동안은 숨김.
- 화면 하단의 글자·버튼·카드와 겹치지 않도록 중앙→오른쪽→왼쪽 순으로, 그래도 겹치면 16px씩 위로 올려 비어 있는 자리에 배치(스크롤 제어용 이벤트가 아니라 표시/숨김 전용).
- 적용 14페이지: 메인, 제품 5, Technology, Warranty, Support, Network 2종, About Us, Privacy Policy, Dealer Portal(각 HTML 끝에 `<script src="assets/scroll-cue.js" defer>` 한 줄). 제외: 로그인·가입·404·딜러 전용 영역(앱 화면). 페이지별로 끄려면 `<html data-no-scroll-cue>`.
- 기존 콘텐츠·레이아웃·애니메이션 변경 없음. 삭제된 파일 없음.

## V298 — TRUSTED BY INSTALLERS 프로필 사진 + Network 이름·사진 매칭 수정
- Network 하단 스토리 3장의 이름↔사진 어긋남 수정(`V298network.html`): 이미지 파일을 이름에 맞게 교체(이름·인용문 순서는 그대로). 근거: `network-story-the-detail-doctor.webp` 사진 속 "DETAIL DOCTORS" 로고, 파일명(shieldbydesign / austin-cook). 수정 후 `network.html` 과 `network-by-name.html` 은 동일.
- 메인 Trusted by Installers 원형 프로필 사진: Network 에 이미 쓰는 사진 3장에서 머리·어깨 정사각형(비율 유지)으로 잘라 256px `media/avatar-*.webp` 3개 추가(새 이미지 검색·생성 없음). 원형 크기만 clamp(40px,3.6vw,52px)로 소폭 확대.
- 레이아웃·전환·링크 변경 없음. 삭제된 파일 없음.
- 미확인: ShieldByDesign·Austin Cook 사진은 이미지 안에 이름 표기가 없어 파일명만이 근거(Detail Doctor 는 로고로 확인).

## V297 — TRUSTED BY INSTALLERS 계정 링크 보완
- The Detail Doctor → Instagram https://www.instagram.com/thedetaildoctorny/ (사용자 제공 링크) 연결. Austin Cook(TikTok)·ShieldByDesign(Instagram)은 기존 공식 계정 유지.
- 프로필 사진: 원형 중앙 크롭(object-fit:cover) 표시 기능 추가. 공식 계정 사진 파일을 확보하지 못해(이 환경에서 Instagram/TikTok 접근 불가) 사진 경로(avatar)는 비워 둠 → 회색 원 유지. TRUSTED_SLIDES 의 avatar 에 파일 경로만 넣으면 적용.
- 그 외 레이아웃·전환·애니메이션 변경 없음. 삭제된 파일 없음.

## V296 — TRUSTED BY INSTALLERS 레퍼런스 영상 기준 재구성
- 영상에 없는 요소 제거: 큰 제목·소개 문구·3개 항목·"Installer Network" 링크·출연자 카드 테두리·직함/영상 설명·소리 안내 칩. 남긴 것: 섹션 라벨, [후기 + 출연자(원형 아바타·이름·계정) | 9:16 영상], 원형 화살표 2개 + 막대 점.
- 전환: 장면(후기+영상)이 한 덩어리로 영역 폭만큼 맞붙어 좌우 이동, 영역 밖 잘림, 0.58초 cubic-bezier(.25,.24,.27,.96), 마지막→처음 순환. 스크롤 연동·섹션 고정 없음(버튼·점·←→·스와이프로만 전환).
- 후기+출연자 영역 클릭 → 공식 계정(새 탭): Austin Cook → TikTok @austincookofficial, ShieldByDesign → Instagram @shieldbydesign. The Detail Doctor 는 공식 계정 미확인으로 링크 없음.
- 수정 범위: 메인 페이지 해당 섹션(HTML·CSS·JS)과 README. 삭제된 파일 없음.

## V295 — TRUSTED BY INSTALLERS 재구현 (레퍼런스 기준)
- 스크롤 기반 전환·진행값 애니메이션·섹션 고정(sticky)을 전부 제거. 일반 페이지 스크롤 그대로이며, 전환은 화살표·점·←→ 키·좌우 스와이프로만 일어납니다(스크롤 이벤트 사용 없음).
- 레퍼런스 영상을 60fps 프레임 단위로 측정해 재현: 한 장면 = [후기·출연자 | 9:16 영상]이 한 덩어리로, 영역 폭만큼 맞붙어 함께 이동(영역 밖 잘림). 0.58초, 속도 곡선 cubic-bezier(.25,.24,.27,.96)(빠른 출발 → 긴 감속). 마지막 다음은 처음으로 이어짐. 전환 중 입력은 1회 대기 후 이어서 진행.
- 출연자 카드(이름·활동·공식 계정) 전체가 링크(새 탭, rel=noopener). 확인된 공식 계정만 연결: Austin Cook → TikTok @austincookofficial, ShieldByDesign → Instagram @shieldbydesign. The Detail Doctor 는 공식 계정을 확인하지 못해 링크 없음(account:null).
- 수정 범위: 메인 페이지 TRUSTED BY INSTALLERS 섹션(HTML·CSS·JS) + README. 영상 에셋(media/installer-1~3.mp4) 그대로 재사용. 삭제된 파일 없음.

## V294 — 메인 페이지 TRUSTED BY INSTALLERS 개선
- 레퍼런스(가로 슬라이드: 정지 → 빠른 가로 이동 → 정지, 영상 카드가 글보다 먼저 이동)를 스크롤 진행도에 연동. 섹션이 화면에 고정된 채 스크롤하면 [후기·이름·소개 글]과 [9:16 영상]이 한 장면으로 옆으로 넘어갑니다. 화살표·점 클릭, 위로 스크롤하면 이전 장면으로 되돌아감.
- 출연자 정보 표시: 이름 / 활동 분야·지역(확인된 경우만) / '이 영상에서' 내용 / 후기 문구. 이름을 누르면 videoUrl(원본 영상) → 없으면 instagramUrl(프로필)로 새 탭 이동(↗ 표시·aria 안내 포함).
- 영상 3개는 기존 media/installer-1~3.mp4 그대로 재사용(새 에셋 없음). 데이터는 파일 아래쪽 'TRUSTED BY INSTALLERS — 설정 영역'(TRUSTED_SLIDES)과 번역표 ts.s1~s3.*.
- 확인된 링크만 사용: ShieldByDesign 인스타그램 프로필 1건. Austin Cook·The Detail Doctor 는 신원/원본 영상 URL을 확인하지 못해 링크 없음(videoUrl·instagramUrl 비워 둠). 원본 영상 URL은 3건 모두 미확인.
- 이 섹션 외 다른 섹션·내비게이션 변경 없음. 삭제된 파일 없음. 수정 파일: V294miraclecoat-integrated-preview.html(+README).

## V293 — Technology Hero 스크롤 인터랙션
- Technology 페이지 상단 Hero에 레퍼런스(가로 슬라이스/블라인드 전환) 스크롤 인터랙션 적용. 스크롤 진행도에 연동되어 하단→상단으로 불규칙한 굵기의 띠 30개가 순차적으로 덮이며 다음 섹션(#core)으로 연결, 역스크롤 시 그대로 되돌아감(rAF 보간으로 끊김 없음).
- Hero 이미지·문구·타이포·섹션 순서·이후 섹션 기능은 변경 없음. 수정 파일: V293technology.html만.
- prefers-reduced-motion에서는 일반 스크롤로 대체. 삭제된 파일 없음.

# V292
- Technology 타이포그래피를 메인 페이지 토큰 기준으로 통일(추가 <style id="v292-type">만 사용, 레이아웃·미디어·JS·문구 불변, 메인/다른 페이지 불변).
- 매핑: 페이지 타이틀 h1 = --fs-display(PC 129.6 / 모바일 52px, w200) · 섹션 헤드라인 h2 = --fs-h2(77.76 / 38px, w200, lh 1.0, -.04em) · 서브 헤드라인 h3(레이어명·STRETCH/TACK/PERFECTION) = --fs-h3(41.76 / 26px, w200) · 리드 = --fs-lede(lh 1.7) · 본문 = --fs-body(lh 1.6) · 캡션/UI = --fs-ui · 라벨(모노) = --fs-label, 자간 .22em(메인 .eyebrow와 동일).
- 메인 헤드라인의 대문자(text-transform) 처리는 톤앤매너로 보고 적용하지 않음.

# V291
- Technology "The same color, every batch." 섹션: 토글(Typical color film/ColorShield), 비교 패널, 캡션, 안내문 및 관련 JS/CSS 제거. 영상(colorshield-v2.mp4)·제목·설명(99.9% (ΔE<1) 포함)은 원문 그대로, 영상 위에 텍스트만 배치(블랙 58% 오버레이). 다른 섹션 수정 없음. 파일 삭제 없음.

# V290
- Technology Orange Peel 모바일(≤900px)만 수정: V284에서 생긴 이미지 우측 40px 빈 영역(너비 100% + 음수 마진 충돌) 제거. 이미지는 화면 너비 전체(좌우 0)로 4:5 원본 비율 유지, 잘림/왜곡 없음. 버튼·프레임 전환 불변. 데스크톱(>900px) 불변.

# V289
- WATER ROLLS OFF 영역만 수정. (1) BARE PAINT / WITH TOPCOAT 버튼을 Orange Peel 토글(.op-sel 알약형, 선택 = 흰 배경/검정 글자)로 변경, 두 버튼은 하나의 선택 그룹(aria-pressed 즉시 전환 + 기존 프레임 재생 연동). (2) 모바일(≤900px)에서 이미지 패널 좌우 20px(페이지 여백과 동일) 인셋, 토글↔이미지 간격 확보, 캡션 정렬 일치. 데스크톱 레이아웃·프레임·전환 속도 불변. 다른 섹션 수정 없음, 파일 삭제 없음.

# V288
- Hydrophobic 프레임: 원본 ZIP 해상도 1920×1080 그대로 150장 사용(`media/hydrophobic/f001~f150.avif`, 합계 9.7MB). 표시 영역(PC 21:9 / 모바일 4:3)에 맞춰 비율 유지 중앙 크롭 후 단 1회 리사이즈(캔버스 크기 = 표시크기×DPR, 원본 초과 확대 없음). V287의 1024×576 webp 세트는 이 버전에서 제거.
- 전환 속도: 전체 구간 약 5초 → 1.5초. 클릭 즉시 재생 시작(≈10~25ms 내 첫 프레임 변화), 페이지 로드 후 유휴 시간에 프레임 전체를 미리 로딩·디코딩해 캐시. 역방향도 동일하게 즉시.
- ColorShield(빨간 페라리 영상): 영상을 배경으로 하고 그 아래 있던 텍스트·토글·패널을 영상 위로 통합(블랙 58% 오버레이).
- Yellows(UV and yellowing protection) 섹션 전체 제거(제목·설명·연도 슬라이더·패널·관련 CSS/JS).
- 용량 확보를 위해 어느 페이지도 참조하지 않는 `media/miracle-m-matte/`(124장, 3.3MB)를 이 트리에서 제거(이전 버전에는 보존).
- 버그 수정: V284~V287에서 모바일 레이아웃 폭이 390→417px로 늘어나던 문제(6레이어 스택 크기)를 수정.

# V287
- Technology Hydrophobic(WATER ROLLS OFF) 물 테스트의 시각 표현만 프레임 시퀀스로 교체. 레이아웃·크기·버튼·텍스트·배경색 불변.
- 첨부 topcoat-ezgif-split.zip(ezgif-frame-001~150.jpg, 1920×1080, 150장)을 파일명 순서대로 `media/hydrophobic/f001~f150.webp`(1024×576, 총 6.2MB)로 변환(용량 한도 때문에 해상도·품질 축소, 프레임 추가/생성 없음).
- BARE PAINT = 첫 프레임, WITH TOPCOAT = 마지막 프레임. 전환은 현재 위치에서 목표까지 정/역방향 순차 재생(전체 약 5초, 거리 비례), 연타 시 현재 프레임에서 즉시 방향 전환. 기존 SVG 물방울 일러스트 2종 제거(캔버스로 대체).
- 삭제한 기존 파일 없음(마크업의 SVG만 교체). 다른 섹션·페이지 수정 없음.

# V286
- Technology Self-Healing: 인터랙션 바로 아래에 별도로 표시되던 중복 영상(.sh-band / #shVid)과 관련 CSS·JS 제거. 인터랙션 배경 영상(#shBg)·온도 슬라이더·기능은 그대로. 섹션 하단은 기존 하단 여백만 남겨 다음 섹션과 자연스럽게 연결. 다른 섹션/페이지 수정 없음. 파일 삭제 없음.

# V285
- Technology 3곳만 수정. (1) Hero 배경: 기존 원본 media/coat/05___Gloss_enhancement.jpg(롤스로이스)를 배경으로 복원 + 블랙 오버레이(이미지 opacity .5 + 55% 블랙). (2) Self-Healing 인터랙션 영역(영상 밴드 바로 위)에 동일 영상(ambient-self-healing.mp4)을 배경 레이어로 추가(opacity .4 + 60% 블랙, pointer-events 없음, 화면에 보일 때만 재생), 이 영역 텍스트·슬라이더 색을 어두운 배경에 맞춰 조정. 슬라이더·영상 밴드 기능 불변. (3) 최하단 CTA 배경을 흰색 → 블랙(#000)으로 변경해 Installation·푸터와 연결, 텍스트·버튼·레이아웃 불변.
- 새 파일 없음, 삭제 파일 없음. 다른 섹션·페이지 수정 없음.

# V284
- Technology 페이지 레이아웃 전면 재설계(Polestar 4 구조 계승). 콘텐츠·섹션 순서·영상/미디어 매핑·JS 인터랙션은 V283과 동일, 배치와 CSS만 변경(추가 <style id="v284-layout>).
- Hero: 대형 타이포(최대 248px) + 하단 6분할 앵커 서브내비. / Hexa-Layer: 스택 비주얼 확대, 6:5 분할.
- Orange Peel: 풀하이트 비주얼 + 하단 정렬 텍스트. / Self-Healing: 헤드라인 행 → 슬라이더+일러스트 → 풀블리드 영상 밴드(영상은 .sh-band로 이동, id 동일).
- Hydrophobic: 헤드라인 행 + 풀블리드 와이드 물방울 패널. / Color Stability: ColorShield(영상 밴드 + 4:8 분할), UV(회색 배경, 패널 좌 8 + 텍스트 우 4).
- Installation: 헤드라인 행 + 풀블리드 9:16 3패널(2px 간격). / CTA: 대형 타이포, 이미지 없음.
- 모바일: 제목 → 설명 → 인터랙션 → 비주얼 순으로 재배치. 삭제한 파일 없음. 다른 페이지 수정 없음(버전 접두어만 V284로 변경).

# V283
- Technology 페이지 전체 재구성. 순서: Hero → Hexa-Layer → Zero Orange Peel → Self-Healing → Hydrophobic → Color Stability(ColorShield + UV 통합) → Installation → Closing CTA. 흑/백 섹션 교차.
- Hexa-Layer: 임시 문구·"cross-check" 문구 전부 제거. 기존 확정 문구가 있는 층(02·04·05)만 설명 표시, 나머지는 이름만.
- Self-Healing: 슬라이더 유지 + media/common/ambient-self-healing.mp4 보조 영상 추가(수치 변경 없음).
- Hydrophobic: 마커 테스트 제거, 물 테스트 유지(좌우 분할, 블랙 배경).
- Color Stability: colorshield-v2.mp4·2패널 토글·UV 연도 슬라이더 유지. uv-and-yellowing-protection.mp4 미사용.
- Installation: 9:16 3패널·영상·TACK WebGL 유지, 상단 이미지 자리표시 제거. CTA: 이미지 자리표시 제거, 버튼 2개 유지.
- 삭제한 파일 없음. 확인 필요: 99%, 99.9%(ΔE<1), 10-year warranty, ~96°F/~149°F, 홈(36.5°C)과 온도 불일치.

# V282
- ColorShield 영상: 좌우 검정 여백 제거(object-fit: cover, 영역 가로 전체를 채움; 넓은 화면에서 위아래만 약간 잘림).

# V281
- ColorShield 영역 영상을 새 첨부 영상(media/colorshield-v2.mp4, 1600×900 + 포스터)으로 교체, 영역 비율 16:9. 그 외 변경 없음. (V280의 세로 영상 파일은 이전 버전에 보존)

# V280
- Technology: Material & Engineering · ColorShield 섹션 상단 이미지 자리표시를 첨부 세로 영상(media/colorshield.mp4, 720×1280 재인코딩 + 포스터)으로 교체, 원본 9:16 비율 유지. 그 외 변경 없음.

# V279
- V277 기준. PERFECTION 패널(9:16) 배경에 새 첨부 영상 적용(media/perfection.mp4 + 포스터), 효과 없음. V278의 UV 섹션 영상 변경은 포함하지 않음(원래 상태).

# V278
- Technology: UV and yellowing protection 섹션 상단 이미지 자리표시를 첨부 영상(media/uv-protect.mp4, 1600×900 재인코딩, 포스터 jpg)으로 교체. 영역 비율 21:9 → 16:9(원본 비율). 그 외 변경 없음.

# V277
- STRETCH: 마우스 반응/WebGL 왜곡/캔버스 제거, 첨부 영상만 그대로 재생. 불필요해진 assets/stretch-video-data.js(V275에서 추가) 삭제.

# V276
- Technology Orange Peel: 선택 버튼 디자인만 이전 알약형 세그먼트(Typical film | MiracleCoat, 흰 선택 알약)로 변경. 기능·JS·배경·이미지·텍스트 변경 없음.

# V275
- STRETCH: 첨부 영상 프레임을 WebGL2 텍스처로 올려 커서 주변의 영상 속 선만 곡선(swirl+push)으로 휘게 함(덧그린 선 없음). 멈추거나 벗어나면 복원. file:// 등 보안 제한 시 assets/stretch-video-data.js(data URI)로 재시도. PERFECTION: 시각 콘텐츠 제거(검정). 배경색: Orange Peel 실측 #000 으로 섹션·02 바·패널 통일, TACK 오버레이를 더 어둡게.

# V274
- Technology: STRETCH/TACK/PERFECTION을 9:16 세로형 3패널로 재구성(배경 위 흰 텍스트 + 어두운 오버레이). STRETCH=첨부 영상 + 마우스 반응 직선(canvas 2D, 모바일은 자동 움직임), TACK/PERFECTION=WebGL2 배경(assets/tech-wgl.js, PERFECTION은 시간 오프셋 t0). 영상 실패 시 검정 배경.

# V273
- Technology: STRETCH/TACK/PERFECTION 영역을 V269 디자인으로 복원(V270~V272의 Bento·배경색 변경 취소; 02 Material & Engineering 바도 V269 상태). 이후 변경: STRETCH 시각 요소를 첨부 영상(media/stretch-lines.mp4, 1280×720 재인코딩, 포스터 jpg)으로 교체, TACK 카드 뒤에 WebGL2 배경(assets/tech-wgl.js). PERFECTION 변경 없음.

# V269 — Technology Orange Peel: 버튼 UI + 배경 연결

- 선택 UI: 텍스트 목록 → 독립 버튼 2개(MIRACLE COAT / TYPICAL FILM). 선택=흰 배경+검정 글자+채운 점, 비선택=테두리+라디오 점, hover 시 강조. 선택에 따라 아래 한 줄 설명 갱신.
- 배경: 섹션 배경을 #000(프레임 가장자리와 동일)으로 통일, 차량은 섹션 오른쪽 끝까지 확장하고 왼쪽 가장자리를 마스크로 배경에 녹여 경계 제거. 모바일은 위쪽 가장자리를 녹여 텍스트와 연결.
- 질감 전환(프레임 시퀀스), 차량 이미지, 좌텍스트/우차량 배치, Illustration 안내문, 다른 섹션은 V268 과 동일.

# V268 — Technology: Orange Peel 섹션 재구현

- 첨부 영상(1600×2000, 5초 · 차량 앞 펜더/헤드램프 클로즈업) 분석: 약 2.3초까지 매끈한 도장 → 3초부터 도장면에만 오렌지필 질감이 서서히 나타나 5초에 최대. 헤드램프 등 비도장부는 변하지 않음. 텍스트/UI 없는 순수 비주얼.
- 구현: 영상의 2.33–5.0초 80프레임을 webp 시퀀스(`media/orange-peel/f001~f080.webp`, 720×900, 총 3.2MB)로 추출 → canvas 로 정/역방향 재생. MIRACLE COAT = 첫 프레임(매끈), TYPICAL FILM = 마지막 프레임(오렌지필), 전환 1.8초 ease-in-out. 도장면에만 질감이 변하는 영상 특성을 그대로 사용(이미지 통교체 아님).
- 레이아웃: 좌(제목·설명·선택 2행·안내문) / 우(4:5 차량, 높이 = 뷰포트에 맞춤)로 한 화면. 모바일은 세로 스택.
- 안내문: `Illustration only.` 유지 + `This illustration is provided as a visual example for better understanding.` 추가.
- 기존 SVG 반사선 일러스트와 해당 JS/CSS 제거. 다른 섹션/제품 페이지 변경 없음.

# V267 — Technology: 이미지 영역 공란화 + 규격 표기

- 최상단 Rolls-Royce 이미지/배경 오버레이/관련 CSS 제거. Hero는 순수 블랙 + 대형 타이틀 구조(여백 재조정).
- 나머지 이미지(6개 챕터 풀폭 밴드 + Application 우측 이미지)는 이미지 삽입 없이 중립 배경의 자리표시(`.iph`)만 배치, 용도/섹션/권장 크기/비율/배치 방식 표기.
  · 챕터 밴드 6곳: 2560 × 1097 px · 21:9 · Full Width (모바일 4:3 중앙 크롭)
  · Application: 1600 × 1200 px · 4:3 · Split Layout (우측)
- 교체 방법: 해당 `.iph` div 를 `<img src alt>` 로 교체(박스 비율은 부모 `.tc-img` / `.th-app-m` 이 유지).
- 나머지 레이아웃/타이포/기능은 V266 과 동일.

# V266 — Technology 페이지 재구성 (Polestar 4 식 정보 구성)

- 대상: 공개 `V266technology.html` 만. 공통 헤더/푸터, 다른 제품 페이지, 딜러 포털 변경 없음.
- 새 순서: Hero(Hexa-Layer Construction, 대형 비주얼 + 섹션 인덱스) → 01 Core Technology(기존 6-layer 스택, 설명 문구/플레이스홀더 그대로) → 02 Material & Engineering(Made for a perfect install · Absolute clarity · ColorShield) → 03 Performance(Ambient self-healing · Hydrophobic topcoat · UV & yellowing) → 04 Application(CTA: View products / Find an installer).
- 기존 문구·수치(96°F/149°F, 99% UV, 10-year warranty, 99.9% ΔE<1 등)와 인터랙션(스택 스크롤, 슬라이더, 마커/물방울 테스트, 비교 토글)은 그대로. 새로 만든 기술 정보 없음.
- 이미지: 기존 자산만 사용(media/coat/*, colorshield-hero-poster.jpg, main-auto-porsche-poster.jpg). 카드/박스 → 헤어라인, 라운드 제거, 챕터마다 풀블리드 이미지 + 좌우 분할, 페이드 인.
# V265 — Miracle Vision: 기존 인터랙션 제거 + BEFORE/AFTER 슬라이더로 교체

- 제거: Vision 의 기존 전면 유리 프레임 슬라이더(`assets/px-glass.js/.css`, `media/vision-frames/` 300장, products-data.js 의 `glassSeq` 설정, product-page.js 의 PX_GLASS 분기/초기화, Vision HTML 의 px-glass 링크). 
- 남김/신규: `assets/px-vba.js/.css`(BEFORE/AFTER 좌우 슬라이더), `media/vision-glass-before.jpg`, `vision-glass-after.jpg`(첨부 원본 그대로). Vision 데이터에 `beforeAfter: true` 플래그.
- 다른 제품(Coat/M/Phantom/ColorShield) 페이지 DOM 은 V264 와 완전히 동일함을 확인. Vision 의 히어로·Why(6개 아코디언)·Details·Gallery 순서/내용은 그대로.

# V264 — Miracle Vision: 전면 유리 BEFORE / AFTER 좌우 슬라이더 추가

- 대상: 공개 Miracle Vision 제품 페이지(`V264product-miracle-vision.html`)의 'See the difference' 섹션, 기존 프레임 슬라이더 아래에 추가. 다른 제품 페이지·딜러 포털·섹션 순서 변경 없음.
- 이미지: 첨부 원본 2장을 byte 그대로 `media/vision-glass-before.jpg`, `media/vision-glass-after.jpg` 로 복사(보정/변형 없음, 2560x1440).
- 구현: `assets/px-vba.js`, `assets/px-vba.css` (Vision 페이지에서만 로드). 두 이미지를 같은 박스에 겹치고 clip-path 로만 드러냄. 왼쪽 BEFORE / 오른쪽 AFTER 라벨은 각 이미지 영역 안에 고정. 마우스·터치·키보드(←→, Home/End) 지원. 모바일은 4:3 박스(두 이미지 동일 크롭).
- 연결: `assets/product-page.js` 에서 `window.PX_VBA` 가 있을 때만(=Vision 페이지) 슬라이더 출력/초기화.

# V263 — Dealer Portal 하단 CTA: JOIN US → 회원가입

- `V263dealer-portal.html` 최하단 CTA 버튼 `Apply now` → `Join us`(CSS로 JOIN US 표시), 링크를 `V263dealer-signup.html`(회원가입)로 연결.
- 로그인 링크("Already a dealer? Log in")·헤더 Dealer Login은 그대로 로그인 페이지. 회원가입/로그인 페이지 및 기능은 변경 없음. 레이아웃/그라디언트/타이포 변경 없음.
- 중간 'Getting started'의 Apply now 버튼은 요청 범위 밖이라 그대로 둠.

# V263 — 공개 제품 상세 페이지: Product Gallery를 최하단으로 이동

- 대상: 로그인 전 공개 제품 페이지 5종 (Miracle Coat / M / Phantom / ColorShield / Vision). 딜러 포털은 변경 없음.
- 변경: `assets/product-page.js`에서 Gallery 섹션 블록을 Details·FAQ 다음(푸터 바로 앞)으로 이동.
- 새 순서: Hero → Why → See the difference → Details·FAQ → **Gallery** → Footer.
- 갤러리 내부 마크업·이미지·슬라이더 동작은 V261과 동일(이미지 경로/HTML 일치 확인). 이미지 파일 교체·삭제 없음.
- QA: 5개 페이지 PC(1440)/모바일(390) — 가로 스크롤 없음, 콘솔 오류 없음, 갤러리 화살표 이동 정상.

# V261 — Dealer ColorShield 색상 = 3D 인터랙션 원본 데이터
- 딜러 ColorShield 상품 페이지의 임의 24색(HEX/이름 없음)을 제거하고, 3D 작업 원본(`assets/products-data.js` miracle-colorshield `colorShift.colors`)의 62색(code·name·hex·finish, 동일 순서)으로 교체. `dealer-data.js`가 이 값을 읽기만 함(공개 페이지·다른 제품 데이터 변경 없음, products-data.js 바이트 동일).
- 마감 필터는 실제 존재하는 Gloss/Metallic/Pearl만. 검색은 코드/이름(공백 무시). 장바구니·주문 표기는 `MC1051 · Miracle Blue · Gloss` 형식 유지, 재주문은 MC 코드로 색상 복원.

# V260 — Dealer Portal 공통 디자인 시스템
- 공통 셸: 좌측 사이드바(Dashboard·Shop·Cart·Orders·Warranty·Claims·Account + Resources/Marketing, 현재 페이지 표시, 로그인 그라디언트 배경) · 단순화된 헤더(브랜드·딜러/등급·검색·장바구니·계정/로그아웃) · 한 줄 푸터. 상단 가로 메뉴/메가메뉴/푸터 링크 열 제거.
- 반응형: ≥961px 사이드바 240px(≤1100 204px) · 761–960px 아이콘 레일 72px · ≤760px 햄버거 드로어(동일 메뉴).
- 위계: 페이지 제목 clamp(26–34px)/700, 표 헤더·상태 배지 통일. 모바일(≤640)에서 모든 `.dtable`은 행 단위 라벨형 레이아웃(`data-label` 자동 부여, `labelTables()`).
- 그라디언트: 사이드바 · Dashboard 블랙 타일 · Account 등급 카드에만. 일반 콘텐츠는 밝은 배경 유지.
- 기능/데이터/로그인·회원가입·결제 테스트 로직 변경 없음. 변경 파일: `assets/dealer-area.js`(shell/sidebar), `assets/dealer-area.css`(V260 블록).

# V259 — Dealer 메인 블랙 타일 배경
- 블랙 단색 → 로그인 페이지와 동일한 팔레트(#0a0a0b→#14161a→#0d1b1f 세로 그라디언트 + 청록 계열 radial 글로우 rgba(18,110,128)/rgba(96,224,225))를 낮은 투명도로 적용. 타일별 글로우 위치만 다름. 레이아웃·콘텐츠·기능 변경 없음.
- 변경 파일: `assets/dealer-area.css`(.bt-dark)

# V258 — Dealer Portal 메인: 벤토 타일 레이아웃
- 레이아웃 기준: 참고 이미지1(비대칭 라운드 타일 그리드, 블랙/라이트 그레이 타일). 콘텐츠 기준: 참고 이미지2.
- 타일: 환영(블랙) · PROMOTION(블랙, 내용 없음, Shop 링크) · Your tier(원형 진행, 구매 박스 수) · 4개 아이콘(Shop/Orders/Warranty/Account) · Recent orders(표) · Dealer resources · Warranty history(표) · Sales & distribution rep.
- 프로모션 문구/할인/시즌 표현 없음. 트래킹 번호 데이터가 없어 `o.tracking` 값이 있을 때만 표시(현재는 상태별 문구).
- 변경 파일: `assets/dealer-area.js`(home), `assets/dealer-area.css`(.bt-*).

# V257 — Dealer Portal 메인 재설계 (대시보드)
- 상단 블랙 계정 밴드(환영·등급·진행률·회원번호·가입일·누적 주문·적용 가격) → 핵심 현황 4칸(아이콘+숫자) → 주문 진행(제품 썸네일 + 4단계 진행선) / 최근 주문 표 / 우측 확인 필요·클레임·최근 등록 → 주요 기능 5개(Shop·Orders·Warranty·Claims·Account).
- 아이콘: 1.6px 라인 SVG 8종(`IC` in dealer-area.js)으로 통일. 이미지: 주문 품목의 첫 제품 이미지(`media/dealer-shop/*`, 기존 에셋) 썸네일.
- 데이터는 `dealer-accounts.js`만 사용(없는 값은 표시하지 않음). 헤더·푸터·다른 페이지 변경 없음.
- 변경 파일: `assets/dealer-area.js`(home), `assets/dealer-area.css`(.dq-*).

# V256 — Dealer Portal 메인 개선 + ColorShield 영문 안내 문구
- Dealer Portal 메인(`dealer-home`)을 정보 중심으로 재구성: 상단 계정 요약(등급·진행 중 주문·미결 클레임·워런티 등록·누적 주문) → 주문 상태 요약 → 최근 주문 표 → 최근 등록·클레임 표, 우측에 빠른 메뉴·확인 필요 항목·계정 정보. 모두 기존 계정 데이터(`dealer-accounts.js`)에서 읽으며 없는 값은 만들지 않음(신규 계정은 빈 상태 안내).
- 제거: 큰 히어로·장식 카드·접이식 상세·실제 연결이 없던 "What's new" 자리표시.
- ColorShield 컬러 선택 하단 안내를 영어로 교체(두 문장). 사이트에 언어 전환 기능은 없음.
- 변경 파일: `assets/dealer-area.js`(home), `assets/dealer-area.css`(.dp-*), `assets/products-data.js`(hint).

# V254 — ColorShield 컬러 선택 정리 + 신규 40색 추가
- 컬러 선택 영역에는 컬러명과 `MC ****` 코드만 표시(RGB/HEX 텍스트 제거). 기존 22색의 이름·코드·데이터는 그대로.
- IMG_5012.MOV 에서 확인한 카드 중 기존과 겹치지 않는 40색을 추가(총 62색). 신규 스와치는 점 표시 + "New colors" 구분선. 영상 기준 근사값이며 공식 색상값이 아님.
- 3D 모델·회전·드래그·차체만 색 변경·레이아웃은 그대로. 변경 파일: `assets/products-data.js`, `assets/px-cshift.js`, `assets/px-cshift.css`, docs/.
- 상세: `docs/COLORSHIELD_3D_NOTES.md` §10.

# V253 — Range Rover Sport 3D 차량: 비어 있던 실내 구조 추가
- 분석 결과: 기존 모델의 차체는 **한 겹의 바깥 껍데기**뿐이었고 실내는 평평한 바닥판(Plastic) 하나만 있었음. 시트·대시보드·스티어링·센터 콘솔·도어 안쪽 패널·헤드라이너·실내 바닥재·기둥 트림·엔진룸이 모두 없었고, 휠하우스(도장 면)가 실내 쪽으로 그대로 노출. 후면 휠하우스·창문 틈으로 뒤쪽 배경이 보임.
- 추가한 실내(별도 메시, 약 3.3만 삼각형, 약 117KB): 앞좌석 2·뒷좌석 3인 벤치(쿠션·등받이·측면 볼스터·헤드레스트), 입체 대시보드(계기판 후드·센터 스크린·송풍구·센터 스택·글로브박스), 스티어링 휠(림·허브·스포크·컬럼)·페달, 센터 콘솔(변속 노브·컵홀더·팔걸이), 4개 도어 패널(상·하단·팔걸이·손잡이·스피커), A/B/C 필러 트림, 헤드라이너·선바이저·실내 미러, 바닥 카펫·센터 터널·적재함 바닥, 휠하우스 라이너(후륜 아치 쉘), 엔진룸 차폐(격벽·엔진·라디에이터·후드 하부 패널). 색은 블랙/다크 그레이.
- 외장은 변형 없음: 기존 외장 메시 파일(`rr_web.glb`)은 그대로이고 실내는 별도 GLB 로 같은 좌표계에 얹음. 외부로 튀어나오지 않도록 창유리 기울기에 맞춰 기둥 트림을 배치하고, 실내 유무 비교 렌더(24개 시점, 유리를 불투명으로 두고 픽셀 비교)로 외장 위로 튀어나오는 부분이 없는지 확인·수정.
- 창유리(`Glass`)를 반투명 틴트(불투명도 0.42)로 바꿔 유리 너머로 실내가 보이게 함. 실내 보조광 1개(바깥 면에는 영향 없음) 추가.
- 카메라·크기·회전·드래그·색상 변경·레이아웃은 그대로. 변경 파일: `assets/cs3d.js`, `assets/cs3d-model.js`(실내 GLB base64 추가), `assets/px-cshift.js`(실내 데이터 전달). 제작 스크립트: `tools/colorshield-3d/build_interior_bpy.py`.

# V252 — ColorShield 3D 차량을 Range Rover Sport 2018 모델로 교체
- 첨부한 `Range_Rover_Sports_2018_.GLB.glb`(원본 재질·텍스처 포함)를 기본 3D 차량으로 적용. FBX·.blend 는 같은 모델이라 GLB 를 사용. 이전 모델(V251 untitled3, V250 단순 SUV, V248 GLS)은 사용하지 않음.
- 경량화: 원본 24.3MB/약 52만 삼각형 → 1.98MB/약 15.7만 삼각형 (텍스처 4096→1024 이하 축소, gltfpack meshopt). `assets/cs3d-model.js`(약 2.6MB)에 base64 로 내장 → 더블클릭(file://)에서도 로드.
- 색상 변경 대상: 재질 `Car Paint`(차체 도장, 약 3.5만 삼각형)만. 유리·휠(타이어 포함)·브레이크·램프·카본 후드·크롬 등은 GLB 의 원래 재질 그대로(유리는 스튜디오 반사만 약하게 조정).
- 모델 방향(길이가 X축)에 맞춰 뷰어에서 회전. 카메라·크기는 기존 로직이 자동 맞춤.
- 변경: `assets/cs3d.js`(재질 처리), `assets/cs3d-model.js`, `assets/px-cshift.js`(안내 주석). 22색 데이터·레이아웃·다른 페이지는 변경 없음. 원본 3개 파일은 작업 보관함에 보존(ZIP 용량 제한으로 패키지에는 경량화본만 포함: `tools/colorshield-3d/rangerover-web.glb`).

# V251 — ColorShield 3D 차량을 새 untitled3.obj 모델로 교체
- 새로 첨부한 `untitled3.obj`(벤츠 GLS형 SUV)를 기본 3D 차량으로 적용. 이전 모델(V250 단순 SUV, V248 GLS)은 사용하지 않음(파일은 `tools/colorshield-3d/`에 보관).
- 변환: OBJ(80MB, 약 101만 삼각형, 29개 오브젝트) → 배경 돔(`Circle_Circle.001`, 109 단위) 제외 → GLB → meshopt 경량화(약 16.6만 삼각형, 680KB) → `assets/cs3d-model.js`에 base64 로 내장(더블클릭 file:// 에서도 로드).
- 색상 변경 대상: 재질 `CAR_PAINT_GRAY`(차체 도장, 4개 오브젝트에 걸쳐 있는 모든 면)만. 유리·휠·타이어·램프·크롬 등 나머지 재질은 값이 바뀌지 않음.
- 주의: 첨부에 `untitled3.mtl` 과 텍스처가 없어(OBJ 는 `mtllib untitled3.mtl` 을 참조) 원본 재질 값은 알 수 없음. 재질 이름(`Material.003` 등)과 렌더 위치로 역할을 판별해 PBR 값을 직접 지정함(`tools/colorshield-3d/cs3d.src.js` 의 `ROLE`). 원본 MTL 을 주시면 그 값으로 교체 가능.
- 원본 `untitled3.obj`(80MB)는 ZIP 용량 제한(400MiB) 때문에 패키지에 넣지 못하고 작업 보관함에 별도 보존. 변환 스크립트: `tools/colorshield-3d/untitled3_obj_to_glb.py`.
- 변경: `assets/cs3d.js`(GLB 로더 복원 + 재질 표), `assets/cs3d-model.js`, `assets/px-cshift.js`(모델 전달부). 22색 데이터·레이아웃·다른 페이지는 변경 없음.

# V250 — ColorShield 3D 차량을 첨부 ColorShield_SUV.obj 모델로 교체
- 기존 GLS GLB 모델 대신 첨부한 `ColorShield_SUV.obj` + `vehicle.mtl` 을 3D 차량으로 적용. OBJ/MTL 원문을 그대로 `assets/cs3d-model.js`(스크립트)에 내장 → 더블클릭(file://)·웹서버 모두 동일하게 로드(별도 파일 요청 없음).
- 색상 변경 대상은 재질 `body_silver`(차체) 하나뿐. glass·tire·rim·hub·dark_trim·grille·lamp·chrome·roof_trim 은 vehicle.mtl 의 색/투명도 그대로 유지(색상 클릭 시 값이 바뀌지 않음을 브라우저에서 확인).
- 변경: `assets/cs3d.js`(OBJ 로더로 교체, GLTF·meshopt 코드 제거 → 번들 589KB→약 500KB), `assets/cs3d-model.js`(GLB base64 1.6MB → OBJ/MTL 약 58KB), `assets/px-cshift.js`(모델 전달부). 소스·원본은 `tools/colorshield-3d/`(`cs3d.src.js`, `source-obj/`)에 보관. 22색 데이터·레이아웃·다른 페이지는 변경 없음.
- 모델 한계: README.txt 에 적힌 대로 2D 참고 이미지 한 장에서 만든 단순화(약 2,250 삼각형) 근사 모델이라 각진 형태이며 실제 제조사 CAD 가 아님. OBJ 에 법선이 없어 40° 이상 꺾이는 모서리는 유지하고 완만한 곡면만 부드럽게 처리.
- 이전 GLS 모델(`tools/colorshield-3d/gls-web.glb`)은 보관만 하고 사용하지 않음.

# V249 — ColorShield 3D 차량 미표시 수정
- 원인: HTML을 압축 해제 후 더블클릭(file://)으로 열면 브라우저가 3D 모델 파일(.glb)의 fetch 를 막아("URL scheme file is not supported") 모델이 로드되지 않았음(웹서버 http 에서는 정상이라 이전 검수에서 놓침).
- 수정: 모델을 `assets/cs3d-model.js`(base64 스크립트)로 포함해 fetch 없이 로드. 변경: `assets/px-cshift.js`, `assets/cs3d.js`, `assets/products-data.js`(model 경로 2곳), 신규 `assets/cs3d-model.js`. 삭제: `media/colorshield-3d/gls-web.glb`(→ `tools/colorshield-3d/`로 이동).
- 색상 데이터·레이아웃·다른 페이지는 변경 없음.

# V248 — Miracle ColorShield 컬러 인터랙션 전면 리뉴얼 (3D 실시간)
- 기존 19색 사진 프레임 방식을 **3D 차량(WebGL) 실시간 컬러 변경**으로 교체. 색은 실제 샘플 영상에서 추정한 22색(코드·이름은 카드 표기 그대로).
- 변경 파일: `assets/px-cshift.js`, `px-cshift.css`, `products-data.js`(colorShift 데이터 2곳), 신규 `assets/cs3d.js`, `media/colorshield-3d/gls-web.glb`, `docs/`(색상 데이터·프레임·분석 문서), `tools/colorshield-3d/`. 삭제: `media/colorshield-color/`(백업에 보관).
- 다른 제품 페이지·공통 코드는 변경 없음. 자세한 내용: `docs/COLORSHIELD_3D_NOTES.md`

# V247 — Warranty 히어로 배경 이미지 교체
- Warranty 페이지 최상단 히어로의 검정 배경을 첨부 이미지로 교체 (cover, 비율 유지·왜곡 없음).
- 변경 파일: `assets/warranty.css`(히어로 배경·오버레이 규칙 추가), 신규 에셋 `media/warranty/warranty-hero-d.webp`(PC), `warranty-hero-m.webp`(모바일 세로 크롭), `warranty-hero-original.jpg`(원본 보관).
- 텍스트/버튼/높이/반응형 구조는 그대로. 가독성용 어두운 오버레이는 히어로 내부에서만 적용, 하단은 아래 조회 카드의 검정 영역과 자연스럽게 이어지도록 페이드.
- 다른 페이지·공통 CSS 영향 없음(`.wr-hero`는 warranty 페이지 전용).

# V246 — 제품 상세 5개 페이지: Gallery를 Why Miracle 바로 다음으로, All Films 섹션 삭제, Why 배경 밝게

- 섹션 순서: 상단 소개 → Why Miracle [제품] → Gallery → See the difference → At a glance(Details·FAQ). Gallery 코드는 그대로이고 위치만 이동.
- All Films 섹션(제목·링크·목록)과 전용 CSS(`product-page.css`, `px-coat.css`)를 모두 삭제.
- Why Miracle 배경: 검정(#08080a) → 바로 아래 섹션과 같은 #f2f1ee(`--paper`). 제목/소제목/버튼 글자색만 어두운 색으로, 카드(이미지·아코디언)는 그대로. 검정→밝은색 전환 그라디언트 규칙 제거.
- 수정 파일: `assets/product-page.js`, `assets/product-page.css`, `assets/px-coat.css`, `assets/px-six.css`.


## V318 — Miracle Eternal site-wide exposure
- Support: product card 06 + warranty list (Unlimited). Dealer Information: tab, comparison column, panel.
- Dealer shop: Eternal added as last SHOP entry (`price:null` → "Price to be confirmed", add-to-cart disabled; `View details →` opens `dealer-product.html#eternal`). Fill size/price/list/len in `assets/dealer-data.js` to enable purchase.
- Shop menu, search, warranty/register/map film lists, 5 product-page fallback lists, main-page JSON-LD.
- `products-eternal.js` is now loaded by dealer pages (+ `cardCap`).
- Not changed: existing products' data/behavior.

## V319 — Feedback round (KakaoTalk)
- ColorShield dealer page: swatch grid, finish chips and "Color chart (PDF)" removed; two inputs (Color Name / Color Code, linked, with suggestions) drive the selection; Add to cart disabled when no color matches.
- Dealer dashboard: Recent orders 4→3 rows, Shipping/tracking column removed; Promotion tile replaced by a prominent Holiday sale tile (copy taken from the feedback screenshot, [TBC] items kept).
- "More Clear PPF" selector: not present in this mockup (nothing removed).

## V320 — Dealer shop thumbnails + ColorShield free-form color code
- Shop thumbnails: Clear 9mil = Clear 8mil image, Vision = Phantom (Gloss) image, Eternal = Clear 8mil image (data only, `assets/dealer-data.js`).
- ColorShield: Color Code accepts codes not in the list (letters/numbers/space . _ / # -, ≤32 chars, saved uppercase); order lines store "<CODE> · Custom color code". Registered codes unchanged.


## V321 changes
1. **Super Admin overhaul (from the screen recording)** — new light sidebar + breadcrumb top bar + large page headers. New pages: Members (tabs, filters, search, paging, bulk approve/decline/tier/role, detail panel), Referrers (sales list, KPIs, monthly chart, referred dealers), Referral links (assign/remove, hand over all dealers with confirm, issue code), Promo banner (image upload JPG/PNG ≤2 MB, title/detail/link/dates/show, live dashboard preview, past banners + Reuse). All existing pages kept (Dashboard, Orders, Inventory, Claims, Customers, Audit log, Roles). Writes are Super Admin only; Admin has read-only access. Every write is logged in the Audit log. Files: `assets/admin-ext.js`, `assets/admin-data.js`, `assets/admin.js`, `assets/admin.css`, `assets/promo-banner.js`.
2. **Dealer ColorShield** — color list/swatches/selection removed; free-text Color Code + Color Name; ordering works for any entered code/name and reaches cart, order and order detail.
3. **Spec Sheet PDF** buttons/links removed from dealer product pages.
4. **Marketing Materials** — 11 real items in 4 categories (Documents, Brochure, Product info, ColorShield) with preview/lightbox, open and download.
5. **Dealer dashboard promo tile** is driven by the Promo banner page (`MCPromo`, localStorage); hides itself when off/expired.
Package note: `shots/*`, `media/mc-reasons-car.png` and four unreferenced `dealer-field-*-full.*` videos are excluded to stay under 400 MiB.


## V322 changes — Dealer Portal mobile layout (≤960px; desktop unchanged)
Reference: Polestar 4 mobile site (structure: slim header, section tabs, large display type, full-width imagery, one primary action, sheet-style detail).
- New `assets/dealer-mobile.css` (loaded after `dealer-area.css` on dealer pages) + small changes in `assets/dealer-area.js`.
- Header: slim bar + swipeable section tabs (Home/Shop/Orders/Warranty/Claims/Marketing); tucks away on scroll down, returns on scroll up; tier bar scrolls with the page.
- Shop: one large card per product (4:3 full image, price, full-width button). Product pages: full-bleed gallery with swipe thumbnails, persistent bottom buy bar (qty + Add to cart).
- Orders / Warranty / Claims: list rows become compact cards; tapping a row opens a full-screen detail sheet (back button / browser back closes it).
- Cart, Warranty register (fixes a form that was wider than the screen), Account (installer-map form + preview now stack), Marketing, filters (swipeable tabs with edge fade).
- Inputs 16px (no iOS zoom), tap targets ≥ 44px for main controls, safe-area padding for the bottom bar.
