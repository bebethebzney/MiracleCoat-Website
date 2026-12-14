> **[V313 갱신 — 2026-12-11]** 아래 본문은 V303 기준 기록으로 보존했습니다. 최신 현황은 이 박스와 `HANDOVER_V313.md`를 기준으로 하세요.
> - 공개 페이지: 홈, About, Technology, Warranty, Support, Find Installer(+by-name), 제품 상세 **6개**(Miracle Clear / Clear Satin / **Eternal(V312 신규)** / Phantom / ColorShield / Vision), Dealer Information, Privacy Policy, **Terms(V313 신규·초안 구조)**, 404. Dealer 가입·로그인, Dealer Portal 화면 약 12개, Admin 2개.
> - 제품명: Miracle Coat/Plus → **Miracle Clear**(상세 페이지 안에서 Miracle Coat 7.8 MIL / Miracle Coat Plus 8.8 MIL), Miracle M → **Miracle Clear Satin**(마감 Satin), 신규 **Miracle Eternal**(Clear 8 스펙 + Color cap sheet + Unlimited 보증). Dealer 영역 표기: "Miracle Clear 8mil / 9mil".
> - 이 문서의 "[TBC] 14건", "공개 17페이지" 같은 수치는 현재와 다릅니다. 화면에 노출되던 [TBC]는 V313에서 정리했고(근거가 없는 항목은 숨김 처리 후 `HANDOVER_V313.md` §11에 확인 목록으로 이관), Warranty 페이지의 미확정 문구는 `?review` 모드에서만 보입니다.
> - 서버 연동 여부는 변함없습니다: **서버·DB·결제·이메일 연동 0건**(`fetch` 호출 없음, 주석 1건). 모든 로그인·주문·결제·워런티 조회·관리자 기능은 브라우저 안 시뮬레이션입니다.

# SITE_COMPLETION_REPORT — MiracleCoat USA 사이트 완성도 보고서 (V303 기준)

작성 기준: 실제 코드(파일·스크립트) 점검 + 브라우저 검증(Playwright, 1440×900 PC / 390×844 모바일, 4K 3840×2160 일부). 완료율(%)은 임의로 계산하지 않았고, 페이지·기능별 상태로만 표기했습니다.

## 0. 한 줄 요약
- **화면(디자인·인터랙션)**: 공개 사이트 17개 페이지, Dealer 영역 12개 화면, Admin 화면 2개(신규 콘솔 + 기존 Claims review)가 모두 열리고 JS 오류·404·가로 넘침이 0건입니다.
- **실제 서비스 기능**: 서버·DB·결제·이메일이 **하나도 연결되어 있지 않습니다**(코드에 `fetch()`/`<form action>` 서버 호출이 0건). 로그인, 주문, 결제, 워런티 조회, 관리자 변경은 전부 브라우저 안에서만 도는 **목업**입니다.
- 따라서 지금 상태는 "**검토용 디자인·인터랙션 목업 완성 단계**"이고, "운영 가능한 사이트"까지는 백엔드 전체가 남아 있습니다(REMAINING_WORK.md).

## 상태 정의
- **완료**: 실제로 구현되어 브라우저에서 정상 작동 확인
- **부분 완료**: 일부만 구현되었거나 검증이 부족
- **목업**: 화면·인터랙션만 있고 서버 기능 없음
- **미구현**: 개발되지 않음

## A. 페이지별 완성도

표기: 디자인 = 레이아웃/디자인 / 인터랙션 / 반응형(PC·모바일 스윕: JS 오류·404·가로 넘침 0건 확인). "콘텐츠"는 자리표시·[TBC] 잔량.

### A-1. 공개 사이트 (17개)
| 페이지 | 디자인 | 인터랙션 | 반응형 | 남은 콘텐츠 이슈 |
|---|---|---|---|---|
| 메인 (miraclecoat-integrated-preview) | 완료 | 완료(히어로 영상, 포르쉐 회전·반사, Find Your Finish 비교, SEMA 등) | 검증됨 (V303에서 4K G-Class 확대) | 자리표시 18, [TBC] 1 |
| Product ×5 (Coat/Phantom/M/ColorShield/Vision) | 완료 | 완료(ColorShield 3D 포함) | 검증됨 | 제품별 일부 수치 "to be provided" |
| Technology | 완료 | 완료(Self-healing 슬라이더 등) | 검증됨 | 일러스트 표기 등 문구 확인 필요 |
| Warranty | 완료(V302 리뉴얼) | 부분 완료(코드 조회 폼은 **목업**, FAQ·이동 바 완료) | 검증됨 | [TBC] 14 (Phantom 상세, 양도, 30일 접수, 폐업 시 안내 등) |
| Support | 완료 (V303에서 4K 수정) | 부분 완료(메시지 폼 **목업**) | 4K·QHD·FHD·노트북·모바일 검증 | 제품 문서 자료 미제공 |
| About Us | 완료 | 완료 | 검증됨 | [TBC] 9, 자리표시 23 |
| Network / Network by name | 완료 | 부분 완료(지도·검색 동작, 시공점 데이터는 검토 CSV 기준) | 검증됨 | [TBC] 17 — 실제 시공점 데이터 확정 필요 |
| Privacy Policy | 완료 | 완료 | 검증됨 | 법무 확정 문구 필요 |
| Dealer Portal 소개(랜딩) | 완료 | 완료 | 검증됨 | 자리표시 8 |
| Dealer Login | 완료 | **목업**(테스트 계정만 통과) | 검증됨 | — |
| Dealer Signup | 완료 | **목업**(제출해도 서버로 가지 않음) | 검증됨 | 자리표시 18(약관 등) |
| 404 | 완료 | 완료 | 검증됨 | — |

### A-2. Dealer Portal (12개 화면, 로그인 필요)
| 화면 | 디자인 | 인터랙션 | 비고 |
|---|---|---|---|
| Home / Shop / Product / ColorShield 상세 | 완료 | 완료 | 가격·등급 할인은 클라이언트 계산 → 서버 계산 필요 |
| Cart / Checkout | 완료 | **목업**(TEST MODE, 결제·세금·배송비 없음) | 주문은 브라우저에만 저장 |
| Orders | 완료 | **목업**("Test tools"로 배송 상태 모의 변경) | 송장·택배 연동 없음 |
| Warranty / Warranty register | 완료 | **목업**(입력 검증·화면 흐름만) | 실제 코드 발급/중복 검사 없음 |
| Claims | 완료 | **목업** | 접수 처리·첨부 업로드 서버 없음 |
| Marketing / Account | 완료 | 부분 완료(다운로드 파일 일부 미제공, 계정 저장은 브라우저) | |
| 공통 헤더·사이드바 | 완료 | 완료(V303: Public Website 링크 추가) | PC·모바일 확인 |

### A-3. Admin / Super Admin
| 화면 | 상태 |
|---|---|
| 이전 `dealer-admin-claims` (Claims review 한 화면) | 목업. 유지됨(삭제 안 함) |
| **V303 신규 `V303admin.html` 콘솔** (Dashboard, Orders, Inventory, Claims review, Customers, Audit log, Roles & permissions) | 목업. 화면·검증·권한 분리·감사 로그가 브라우저에서 동작. 서버 권한 검증은 **없음**(시뮬레이션) |

## B. 기능별 구현 상태
| 기능 | 상태 | 실제 확인한 내용 |
|---|---|---|
| 로그인·회원가입 | **목업** | 테스트 계정 4개(딜러 2·Admin 1·Super Admin 1)만 통과. 비밀번호는 PBKDF2 해시로 비교하지만 클라이언트에서 하는 것이라 보안 기능이 아님. 가입은 서버 전송 없음 |
| 고객 계정·권한 관리 | **목업** | 역할(dealer/admin/superadmin)은 sessionStorage 값. 서버 세션·권한 없음 |
| 제품·주문 관리 | **목업** | 제품 데이터는 정적 JS. 주문은 테스트 계정 샘플 + 브라우저 저장 |
| 장바구니·결제 | **목업** | 결제 수단 연동 없음, "Nothing is charged" 표기 |
| 배송·송장 | **미구현**(화면 목업) | 택배사 API·송장 번호 발급 없음 |
| 워런티·클레임 | **목업** | 조회 폼은 "Warranty lookup is not connected yet" 표시. 클레임 접수·검토 서버 없음 |
| 추천인 코드 | **미구현**(Admin 설정 화면만 목업) | 추천 관계·적립 데이터 모델 자체가 없음 |
| Admin / Super Admin | **목업** | V303 신규. 권한별 화면·API 차단 시뮬레이션, 감사 로그(세션) 구현 |
| 이메일·알림 | **미구현** | 발송 시스템 없음. 비밀번호 재설정도 "Not sent (mock)" |
| 데이터베이스 연동 | **미구현** | DB·API 호출 0건 |
| 보안·서버 측 검증 | **미구현** | 가드는 화면 안내용. 서버 검증·CSRF·레이트 리밋 모두 서버 구현 필요 |
| 공개 사이트 UI(헤더·Support·이미지) | **완료** | V303에서 수정 후 브라우저 확인 |

## C. V303 피드백 반영 결과 (요약)
1. Support 4K 깨짐 — 원인: 좌우 여백 변수 `--gut`이 4K에서 1080px로 커져 `max-width:1280px` 안에서 본문 폭이 0이 됨. ≥1921px에서 폭 1680px로 수정(≤1920px 기존과 동일).
2. 메인 G-Class(Find Your Finish) — 같은 원인으로 4K에서 이미지 폭이 거의 0이었고 FHD에서도 작게 표시되던 것을 확대(이미지 열 확대, 차량 크기 71→104%). Gloss/Matte 두 이미지는 같은 프레임 비율 유지.
3. 공통 헤더 — 15개 공개 페이지가 같은 구조(Home · Brand · Products · Technology · Warranty · Find Installer · Dealer Login/Portal). 11개 페이지×5개 해상도에서 위치 동일 확인. 중복 헤더는 `assets/site-header.js`(버튼 상태)와 동일 마크업으로 정리(정적 사이트라 마크업은 각 파일에 존재).
4. Dealer Portal → 공개 사이트 — "Public Website" 링크를 상단 바·사이드바·모바일 메뉴에 추가.
5. Admin / Super Admin — 위 A-3 및 ADMIN_SYSTEM_REQUIREMENTS.md.

## D. 알려진 한계 / 미확인
- 브라우저 검증은 Chromium(Playwright) 기준입니다. Safari·Firefox·실기기 모바일은 아직 확인하지 않았습니다.
- 4K는 Support·메인 G-Class·헤더 위주로 확인했고, 나머지 페이지의 4K 전체 점검은 하지 않았습니다(헤더 위치만 전 페이지 4K 확인).
- 웹폰트(Google Fonts)는 검증 환경에서 차단되어 대체 폰트로 확인했습니다. 실제 폰트에서는 글자 폭이 조금 다를 수 있습니다.
- 알려진 기존 이슈(이번 범위 밖): `dealer-signup → privacy-policy#terms` 앵커 없음, Warranty `<title>`이 "Miracle M — Paint Protection Film"으로 남아 있음.
