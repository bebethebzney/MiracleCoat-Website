> **[V313 갱신 — 2026-12-11]** 표의 13번 항목 수치(About 9, Network 17, Warranty 14)는 V303 기준입니다. V313 현황: 화면에 보이던 [TBC]는 정리됨(Warranty 미확정 문구 7건은 `?review`에서만 노출). 남은 콘텐츠 작업은 `HANDOVER_V313.md` §11을 기준으로 하세요. 그 외 새로 반영된 사항: ① Terms 페이지 구조 신설(내용은 법무 확정 필요, 우선순위 P0) ② Eternal Unlimited 보증 범위 확정 필요(P0) ③ 공식 도메인·이메일 확정(P0) ④ GA 측정 ID 발급(P1) ⑤ 오픈 시 noindex 해제·sitemap/robots 작성(P0, 대상 목록은 HANDOVER §9).

# REMAINING_WORK — 실제 운영을 위해 남은 작업 (V303 기준)

현재 상태는 "서버 없는 검토용 목업"입니다. 아래는 운영 사이트로 전환하기 위한 항목별 **현재 상태 / 필요한 작업 / 우선순위 / 선행 조건**입니다. 우선순위: P0 = 이것 없이는 출시 불가, P1 = 출시 직전까지 필요, P2 = 출시 후 가능.
기술 스택·일정·비용은 정해진 것이 없어 적지 않았습니다(결정 필요 항목은 맨 아래).

| # | 항목 | 현재 상태 | 필요한 작업 | 우선순위 | 선행 조건 |
|---|---|---|---|---|---|
| 1 | 백엔드 개발 | 없음(`fetch` 호출 0건) | API 서버(인증·딜러·상품·주문·워런티·클레임·관리자). 초안: `docs/BACKEND_API_SPEC.md` | P0 | 스택·호스팅 결정, 요구사항 확정 |
| 2 | 데이터베이스 구축 | 없음(정적 JS·sessionStorage) | 스키마: dealers, users, roles, products/prices/tiers, orders/order_lines/adjustments, inventory, addresses(이력), shipments, warranty_cards/registrations, claims, referrals, audit_log | P0 | 1번 설계, 데이터 이전 대상 정리 |
| 3 | 회원 인증·권한 | 테스트 계정 4개, 클라이언트 해시 비교 | 서버 세션(HttpOnly/Secure/SameSite), 비밀번호 Argon2id, 이메일 인증, 재설정 토큰, 잠금·레이트 리밋, 딜러 승인 흐름, Admin MFA | P0 | 1·2번, 이메일 시스템 |
| 4 | 결제 시스템 | Checkout은 TEST MODE, 결제 없음 | 결제 대행사 연동(호스팅 결제 페이지, 웹훅 서명 검증, 멱등 처리), 세금·배송비 견적. 초안: `docs/PAYMENT_INTEGRATION_GUIDE.md` | P0 | 결제 대행사·세금 정책 결정(사업 결정) |
| 5 | 주문·배송 | 화면과 "Test tools" 모의 변경 | 서버 주문 상태 머신, 재고 예약/차감, 택배사 API·송장, 상태 알림 | P0 | 2·4번, 택배사·창고 운영 방식 |
| 6 | 이메일 발송 | 없음 | 트랜잭션 메일(가입 인증, 재설정, 주문 확인, 배송, 클레임), 템플릿, 반송·스팸 설정(SPF/DKIM) | P0 | 발송 서비스 선택, 도메인 DNS 권한 |
| 7 | 워런티·클레임 | 조회 "not connected", 클레임 화면만 | 워런티 카드 코드 발급·중복 방지, 등록·조회 API, 클레임 접수·첨부 업로드·상태 처리 | P0 | 코드 체계·정책 확정(Warranty 페이지 [TBC] 14건 포함) |
| 8 | 추천인 코드 | 데이터 모델 없음, Admin 설정 화면만 목업 | 추천 관계·적립 규칙·코드 유일성·사용 이력 | P1 | 추천/적립 정책 결정(사업 결정) |
| 9 | 관리자 기능 | V303 목업 콘솔 | `ADMIN_SYSTEM_REQUIREMENTS.md` 전체 구현(서버 권한, 감사 로그, 트랜잭션) | P0 | 1·2·3번 |
| 10 | 보안·개인정보 | 체크리스트만(`docs/SECURITY_CHECKLIST.md`) | 서버 검증, CSRF, CSP/HSTS, 입력 검증, 암호화, 백업, 로그·알림, 개인정보 처리방침 확정·삭제 요청 처리, 취약점 점검 | P0 | 법무 검토(Privacy Policy 확정문) |
| 11 | 서버 배포·도메인 | 정적 파일 ZIP | 호스팅, HTTPS, 도메인(DNS), 스테이징/운영 분리, CI/CD, 모니터링 | P0 | 호스팅·도메인 소유 확인 |
| 12 | 운영·유지보수 | 없음 | 장애 알림, 백업·복구 훈련, 로그 보관, 관리자 매뉴얼, 변경 관리 | P1 | 11번 |
| 13 | 콘텐츠 확정 | 자리표시·[TBC]: About 9, Network 17, Warranty 14 등 | 시공점 실데이터, 제품 수치, 약관, 법무 문구, 이미지·영상 최종본 | P0 | 고객사 자료 전달 |
| 14 | 테스트·품질 | Chromium 기준 스윕 | Safari/Firefox/실기기, 접근성(WCAG) 점검, 성능(이미지·영상 용량), 4K 전 페이지 | P1 | 스테이징 환경 |
| 15 | 사이트 구조 정리 | 정적 HTML 31개(헤더 마크업이 각 파일에 중복) | 서버 렌더링/템플릿 도입으로 헤더·푸터 단일 관리, `V###` 파일명 접두어 제거(운영 URL은 `/admin`, `/dealer/...`) | P1 | 1번 스택 결정 |

## 운영 전 반드시 제거할 목업 요소
- `assets/dealer-test-account.js`(테스트 계정), 로그인 페이지의 `DEALER_PREVIEW_SESSION`/`?demo` 훅
- `assets/dealer-guard.js`(화면용 가드), `assets/admin-data.js`(가짜 서버 계층), Dealer 영역 상단 "Design mockup" 띠, "Test tools"
- 페이지 우하단 "Unofficial design mockup" 배지

## 결정이 필요한 항목 (사업/고객사)
결제 대행사·세금 처리, 딜러 승인 정책, 추천 코드·적립 정책, 워런티 코드 체계와 접수 기한, 택배사, 호스팅·도메인, 개인정보 보관 기간.
