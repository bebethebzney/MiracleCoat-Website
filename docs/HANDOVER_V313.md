# HANDOVER_V313 — 개발팀 인수인계 문서 (V313 코드 기준, 2026-12-11)

이 문서는 V313의 **실제 코드**를 기준으로 작성했습니다. 이전 문서(V303·V243 기준)와 다른 점은 맨 아래 "문서 최신화 내역"에 정리했습니다.
핵심 전제: 이 프로젝트는 **서버가 없는 프론트엔드 목업**입니다. 아래 "구현됨"은 화면·인터랙션이 동작한다는 뜻이며, 서버 기능이 있다는 뜻이 아닙니다.

---

## 1. 구현 범위 한눈에 보기

| 영역 | 프론트엔드(현재) | 서버·운영(개발팀) |
|---|---|---|
| 공개 사이트 15페이지 + Terms(초안 구조) | 화면·인터랙션 완료 | 호스팅, 도메인, HTTPS, CDN, 템플릿화 |
| 제품 상세 6개 | 완료 (데이터: `assets/products-data.js`, `assets/products-eternal.js`) | 제품 DB/CMS 연동(선택) |
| Warranty 페이지 | 제품별 보증 표, FAQ, 코드 입력 UI | 코드 조회·등록 API, 클레임 접수 |
| Find Installer | 502곳 목록·지도·검색(페이지 내 데이터) | 시공점 DB·검색 API, 지도 타일 계약/토큰 |
| Dealer 로그인·가입 | UI + 테스트 계정 | 실제 인증·승인·이메일 |
| Dealer Portal(로그인 후) | Shop/Cart/Checkout/Orders/Warranty/Claims/Account/Marketing 화면 | 전체 서버 기능 |
| Admin | 목업 콘솔(권한·감사 로그 시연) | 서버 권한·감사 로그·트랜잭션 |
| 분석(GA4) | 동의 배너 + 로더(ID 비어 있음 → 로드 안 함) | 측정 ID 발급·설정 |

## 2. 제품 카탈로그 (데이터 출처: `assets/products-data.js`)

| 제품 | 카테고리 | 파일(URL slug) | 두께 | 마감 | UV | 보증 |
|---|---|---|---|---|---|---|
| Miracle Clear | Clear PPF | `product-miracle-coat.html` | Miracle Coat 7.8 MIL / Miracle Coat Plus 8.8 MIL | Gloss | 99% | 10 years |
| Miracle Clear Satin | Clear PPF | `product-miracle-m.html` | 7.8 mil | **Satin** (V313에서 Matte→Satin 정정) | 99% | 10 years |
| Miracle Eternal | Clear PPF | `product-miracle-eternal.html` | 7.8 MIL (Clear 8과 동일 데이터) | Gloss | 99% | **Unlimited** |
| Miracle Phantom | Black PPF | `product-miracle-phantom.html` | 7.8 mil | Gloss · Satin | 99% | 10 years |
| Miracle ColorShield | Color PPF | `product-miracle-colorshield.html` | 7.5 mil | 200+ colors (Gloss·Pearl·Metallic·Satin·Matte·Special) | — | 10 years |
| Miracle Vision | Windshield PPF | `product-miracle-vision.html` | 6.5 mil | Clear (High gloss) | — | 1 year |

- 파일명·URL slug(`miracle-coat`, `miracle-m`)는 이름이 바뀌어도 그대로입니다. 운영 URL 설계 시 301 리다이렉트 정책을 정하세요.
- **Clear 와 Clear Satin 구분**: Clear = 글로스(`miracle-coat`), Clear Satin = 새틴(`miracle-m`). ColorShield의 "Matte"는 색상 라인업의 실제 마감 중 하나라서 **의도적으로 유지**했습니다. 메인의 "Find Your Finish"(글로스/매트 비교 사진)는 컬러 비교 데모라 변경하지 않았습니다.
- **Eternal**: 기본 스펙은 Miracle Coat(Clear 8) 데이터에서 파생(`products-eternal.js`). 별도 항목: Back sheet = Color cap sheet(재단·취급 편의), Warranty = Unlimited. Clear 8의 10년 보증 정보는 연결되지 않도록 분리되어 있습니다. 무제한 보증의 범위·조건·기간 표현은 **확인된 자료가 없어 "Unlimited"로만 표기**합니다.
- **Dealer Shop 상품 ID**: `coat`(Miracle Clear 8mil), `plus`(Miracle Clear 9mil, public 사이트에서는 Miracle Coat Plus 8.8 MIL), `m`(Clear Satin), `phantom`, `cs`(ColorShield), `vision`. **Eternal은 Dealer Shop에 없습니다**(판매 정책 미정).
- Public 이름과 Dealer 이름이 다릅니다(예: public "Miracle Coat Plus" ↔ dealer "Miracle Clear 9mil"). 주문 데이터의 `pid`는 불변 ID이며 이름은 표시용입니다.

## 3. Warranty·Claims 구조

**제품별 보증(표시 기준, `V313warranty.html`와 제품 페이지가 일치)**
- 10년: Clear, Clear Satin, Phantom, ColorShield (설치점이 등록)
- 무제한: Eternal (별도 행·별도 표시, 다른 제품의 보증 문구와 분리)
- 1년: Vision

**현재(목업)**: 5자리 카드 코드 입력 UI는 안내만 표시, 결과 패널은 미리보기용 값(검토 모드 `?review`에서만 보임). Dealer Portal의 Warranty(등록 목록·카드 상세·정정 요청)와 Claims(접수 화면, 60일 창 표시)는 샘플 데이터입니다.

**개발 필요**
- 카드 코드 발급 규칙(5자리, 중복 방지), 등록·조회·정정 API, 만료일 계산
- 클레임 접수(첨부 업로드, 상태 흐름, 관리자 검토 승인/반려/추가 정보 요청)
- 제품별 보증 마스터 데이터(기간 값에 `unlimited` 허용). **현재 코드는 보증 기간을 문자열로 표시만 하므로 만료일 계산 시 Eternal을 별도 처리**해야 합니다.
- 정책 결정 필요: 보증 범위·예외, 양도 가능 여부, 클레임 접수 기한, 설치점 폐업 시 처리 (현재 Warranty 페이지의 해당 문구는 확정 전이라 `?review` 모드에서만 보임)

## 4. Dealer Portal 페이지와 기능

| 화면 | 파일 | 현재 | 서버 필요 |
|---|---|---|---|
| 로그인 / 가입 / 비밀번호 재설정 | `dealer-login.html`, `dealer-signup.html` | 테스트 계정, 폼 검증, 약관 체크박스 → **Terms 링크 `terms.html`** | 인증, 승인, 이메일 |
| 홈(대시보드) | `dealer-home.html` | 티어·최근 주문·자료 링크 | 실데이터 |
| Shop / 제품 상세 | `dealer-shop.html`, `dealer-product*.html` | 6개 제품, 티어 가격 | 가격·재고 API |
| Cart / Checkout | `dealer-cart.html`, `dealer-checkout.html` | TEST MODE, 결제 없음 | 견적(배송·세금), 결제 |
| Orders | `dealer-orders.html` | 상태·취소 요청·재주문 | 주문 상태 머신 |
| Warranty / Claims | `dealer-warranty*.html`, `dealer-claims.html` | 샘플 | §3 |
| Account / Marketing | `dealer-account.html`, `dealer-marketing.html` | 프로필·설치점 지도 노출 설정, 자료(일부 placeholder) | 프로필 API, 파일 서버 |
| Admin | `admin.html`, `dealer-admin-claims.html` | 목업 | `ADMIN_SYSTEM_REQUIREMENTS.md` |

브라우저 저장 키(운영 전 제거 대상): `mcDealerSession`(sessionStorage), `mcDealerCart*`, `mcDealerTestOrders_<profile>`, `mcDealerOrderX_*`, `mcDealerAddr_*`, `mcDealerProf_*`, `mcDealerCk_*`.

## 5. 주문·결제 흐름 (요약)

현재: Cart → Checkout(TEST MODE: 모의 승인/거절/취소 버튼) → Orders. 배송비·세금은 "계산 예정"으로만 표시(0원이나 Free로 표시하지 않음).
운영: `BACKEND_API_SPEC.md`, `PAYMENT_INTEGRATION_GUIDE.md` 참조. 가격·수량·티어는 항상 서버가 결정하고, 결제 완료 판정은 웹훅으로만 합니다. **결제 대행사·세금·배송 정책은 아직 결정되지 않았습니다.**

## 6. API·백엔드 요구사항 추가분 (V313)
기존 엔드포인트 제안(`BACKEND_API_SPEC.md`)에 아래를 추가로 검토하세요.
- `GET /api/products` 응답에 `warranty: { type: "years"|"unlimited", years?: number }` 구분 포함
- 워런티: `POST /api/warranty/register`, `GET /api/warranty/:code`, `POST /api/warranty/:id/correction`
- 클레임: `POST /api/claims`(첨부), `GET /api/claims`, 관리자 `PATCH /admin/api/claims/:id`
- 약관·개인정보 동의 기록: 가입 시 동의한 약관 버전·시각·IP 저장(`terms_acceptances`) — 약관 문서가 확정되고 버전이 생긴 뒤
- 설치점: `GET /api/installers?near=` (현재 502곳이 페이지 내 JSON), 데이터 검수 CSV(`V313-network-data-review.csv`) 결과 반영

## 7. 보안 요구사항
`SECURITY_CHECKLIST.md`를 기준으로 하고 V313에서 다음을 추가했습니다.
- 분석 스크립트: 측정 ID가 비었거나 `G-XXXXXXXXXX` 같은 자리표시자면 **로드하지 않음**, localhost·file·`.test`·`.local` 등 비운영 환경에서는 ID가 있어도 **로드하지 않음**(§8)
- 운영 전 제거: 테스트 계정(`dealer-test-account.js`), `?demo` 훅, `dealer-guard.js`, `admin-data.js`, Dealer 영역 "Design mockup · demo session" 띠, 목업용 Test tools
- 약관 문서 확정 전에는 Terms 페이지를 공개하지 말 것(현재 초안 구조)

## 8. Google Analytics 설정 방법

현재 상태: `GA4_ID`는 **빈 문자열**입니다. 소스의 `G-XXXXXXXXXX`는 설명 주석일 뿐이며 코드가 실제로 사용하지 않습니다. 따라서 **현재 어떤 데이터도 수집되지 않습니다**.

적용 위치: 아래 블록이 16개 HTML 파일(공개 페이지 + 가입 이전 Dealer 안내 + 404 + Terms 등)의 `<head>`에 각각 들어 있습니다.
```js
window.MC_CONFIG = Object.assign({ GA4_ID: '', CONSENT_MODEL: 'opt-in', CONSENT_BANNER: true, DEBUG: false }, window.MC_CONFIG || {});
```
설정 방법(권장): 모든 페이지에 같은 값을 넣어야 하므로 운영 템플릿에서 **한 곳**으로 합치세요. 임시로는 각 페이지 이 스크립트 앞에 `window.MC_CONFIG = { GA4_ID: '<발급받은 G- ID>' }`를 두면 기본값과 병합됩니다.
동작 규칙:
1. ID가 비어 있거나 `G-` 뒤가 `X`뿐인 자리표시자면 로드하지 않음
2. 방문자가 Accept를 누르기 전에는 로드하지 않음(`opt-in`). Global Privacy Control 신호가 있으면 거부로 처리
3. `localhost`, `127.*`, `file:`, `*.localhost`, `*.test`, `*.local`에서는 로드하지 않음. 스테이징에서 테스트가 필요하면 `ALLOW_NON_PRODUCTION: true`를 **스테이징에만** 설정
4. 쿠키 정책 모델(`opt-in`/`opt-out`)은 법무 결정 후 확정 (현재 개인정보처리방침 초안은 "동의 후에만 수집"으로 기술)

## 9. 검색엔진(noindex) 설정

현재: **모든 HTML 35개 파일이 `noindex`** 입니다(검토용 목업이므로 의도된 상태). V313에서도 변경하지 않았습니다.

**운영 오픈 시 noindex 해제(공개) 대상** — 각 파일의 `<meta name="robots" content="noindex, nofollow">` 제거 또는 `index, follow`:
`miraclecoat-integrated-preview`(홈), `about-us`, `technology`, `warranty`, `support`, `find-installer`(= `network`), `product-miracle-coat / -m / -eternal / -phantom / -colorshield / -vision`, `dealer-portal`(Dealer Information 안내), `privacy-policy`, `terms`(**법무 확정 후**)

**계속 noindex 유지 대상** — 검색 노출이 필요 없는 페이지:
`dealer-login`, `dealer-signup`, `dealer-home / -shop / -cart / -checkout / -orders / -claims / -account / -warranty / -warranty-register / -marketing / -product / -product-colorshield`, `dealer-admin-claims`, `admin`, `404`, 그리고 중복 주소인 `find-installer-by-name`, `network`, `network-by-name`
(운영에서는 서버 측에서 인증이 필요한 영역에 `X-Robots-Tag: noindex`도 함께 적용하세요.)

함께 정비할 것: ① `<link rel="canonical">`은 현재 7개 파일에만 있음(홈, about-us, dealer-portal, privacy-policy, terms 외 `network*`는 상대 경로) — 운영 도메인 확정 후 모든 공개 페이지에 절대 URL로 통일 ② `sitemap.xml`, `robots.txt` 신규 작성(현재 없음) ③ 구조화 데이터(JSON-LD)는 홈·about-us·dealer-portal·privacy-policy·terms에만 있음 — 제품 페이지(Product 스키마) 추가는 선택.

## 10. 이메일·도메인 정합성 감사 (V313은 **아무것도 변경하지 않음**)

프로젝트 내부 자료만으로는 공식 이메일 도메인과 운영 도메인을 확정할 수 없어 변경하지 않았습니다.

| 항목 | 값 | 위치 |
|---|---|---|
| 노출 이메일 | `sales@miraclecoatusa.com` | 19개 파일(푸터·404·About·Support·Dealer 영역 등), `dealer-area.js`, `dealer-data.js` |
| 예시 이메일(입력칸 안내) | `jlee@yourshop.com` | `dealer-login`, `dealer-signup` — 실제 주소 아님 |
| 전화번호 | (626) 366-7000 | 푸터 등 — 기존 사이트에서 가져온 값, 개인정보처리방침에서도 "확인 필요" 명시 |
| canonical / og:url / og:image / JSON-LD | `https://www.miraclecoat-usa.com/...`(하이픈 있음) | 7개 파일 + 제품 데이터의 `official` 링크 |
| 이메일 도메인 | `miraclecoatusa.com`(하이픈 없음) | 위와 **다름** |

**확인이 필요한 항목(담당: 총무/마케팅/IT)**
1. 공식 운영 도메인: `miraclecoat-usa.com` vs `miraclecoatusa.com` (둘 다 소유인지, 어느 쪽이 정식인지, 다른 쪽은 리다이렉트인지)
2. 공식 대표/영업 이메일 주소와 개인정보 문의용 이메일
3. 전화번호(626) 366-7000 유효 여부
4. 확정 후 한 번에 바꿀 위치: canonical·og:url·og:image·JSON-LD(위 7개 파일), `assets/products-data.js`의 `official` 링크, 이메일(`sales@…`)이 쓰인 모든 파일, 개인정보·약관의 연락처 항목, 운영 `sitemap.xml`/`robots.txt`

## 11. 내부 담당자 확인이 필요한 항목 (V313에서 "임의로 채우지 않고" 보류한 것)

**제품 정보 (담당: 제품/품질)**
- Clear Satin의 "Non-yellowing", Phantom의 "Fade resistant", Phantom·Vision의 "Including topcoat"(두께 포함 여부): 근거 자료가 없어 **표시를 숨김**(값 자체는 유지)
- Clear Satin FAQ "관리 방법"(왁스 금지, pH 중성 세제): 근거 자료가 없어 **FAQ 항목을 숨김**
- Vision FAQ 2개("시야·센서에 영향?", "와이퍼와 함께 사용?"): 답변이 없어 **질문을 숨김**
- Miracle Clear 9mil(8.8 MIL) 롤 사이즈: 자료가 없어 표시 안 함
- 마케팅 문구 "Over 200 colors" 적용 제품: ColorShield 스펙(`Colors: 200+`)에서 확인되어 "* Miracle ColorShield"로 정리

**Warranty (담당: 영업/법무/품질)** — 아래는 `V313warranty.html?review`에서만 보이는 미확정 문구입니다.
- Clear: "Covers yellowing, cracking, bubbling, peeling, and delamination…" 문구의 확정
- Phantom: 보증 범위 상세
- "Manufacturing defects" 설명의 변색·균열 표현
- 클레임 접수 30일 기한, 양도(첫 소유자만?) 규칙, 설치점 폐업 시 안내
- **Eternal 무제한 보증의 범위·조건·기간 표현·클레임 절차** (현재 "Unlimited"만 표기)

**회사/법무**
- Terms: 전체 조항(10개 섹션 구조만 있음), 회사 법적 명칭, 주소, 준거법
- Privacy: `[CONFIRM: …]` 항목 전부(수집 항목, 보관 기간, 처리 위탁사, 연락처 등)

**콘텐츠 (담당: 마케팅/브랜드)**
- About Us: "10+ Years of R&D", "Truthful Support" 설명 문구(현재 숨김), 히어로·섹션 이미지/영상, 네트워크 지도의 실제 도착지·딜러 위치(현재 "Illustrative map"으로 표기)
- Dealer Information: 지원 국가 수/목록(FAQ "Which countries do you ship to?" 숨김 상태), "From the field" 영상 3개, 설치/제품 영상
- Find Installer: 고객 후기("Coming soon" 카드), 설치점 검수 CSV 48건 처리 결정
- 이미지: Eternal 전용(12곳 + 비교 2곳), Vision 롤 사진(Dealer Shop), 구 명칭이 찍힌 패키지 사진 교체
- Dealer Portal 자료: Marketing 자료 일부 placeholder

## 12. 문서 최신화 내역 (이번 작업)
| 문서 | 상태 |
|---|---|
| `HANDOVER_V313.md` | **신규** (이 문서) |
| `SITE_COMPLETION_REPORT.md` | 상단에 V313 기준 현황 추가, 본문은 V303 기준 기록으로 보존 |
| `REMAINING_WORK.md` | V313 기준으로 항목·수치 갱신 |
| `BACKEND_API_SPEC.md` | 제품·워런티·클레임·약관 동의 추가 사항 부기 |
| `SECURITY_CHECKLIST.md` | V313 추가 항목 부기 |
| `PAYMENT_INTEGRATION_GUIDE.md` | 현재 표시 상태 부기 |
| `TEST_REPORT.md` | V313 테스트 결과 추가(V243 결과 보존) |
| `ADMIN_SYSTEM_REQUIREMENTS.md`, `COLORSHIELD_3D_NOTES.md` | 변경 없음(현재 코드와 일치) |
