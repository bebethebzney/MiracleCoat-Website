/* ═════ 공개 사이트 공통 헤더 보조 스크립트 (V322) ═════
 * 헤더 마크업은 각 페이지에 같은 구조로 들어 있고(Home · Brand · Products · Technology · Warranty · Find Installer · Dealer 버튼),
 * 이 파일은 Dealer 버튼([data-dealer-entry])의 상태만 바꿉니다.
 *   · 로그인 전: "Dealer Login" → 로그인 페이지
 *   · 로그인 후: "Dealer Portal" → 딜러 홈(관리자 계정이면 Admin 콘솔)
 * 로그인 여부는 dealer-guard.js 와 같은 모의 세션(sessionStorage 'mcDealerSession')으로 판단합니다.
 * ※ 이것은 화면 표시용입니다. 실제 서비스에서는 서버 세션을 확인해 같은 결과를 내려주세요(HttpOnly 쿠키 등). */
(function () {
  var DEALER_HOME = 'V322dealer-home.html', ADMIN_HOME = 'V322admin.html';
  function session() {
    try { var s = JSON.parse(sessionStorage.getItem('mcDealerSession') || 'null'); return s && s.exp && s.exp > Date.now() ? s : null; }
    catch (e) { return null; }
  }
  function apply() {
    var s = session(), els = document.querySelectorAll('[data-dealer-entry]');
    for (var i = 0; i < els.length; i++) {
      var a = els[i];
      if (s) {
        a.textContent = (window.I18N && I18N.t) ? I18N.t('nav.dealerPortal') : 'Dealer Portal';
        a.setAttribute('href', (s.role === 'admin' || s.role === 'superadmin') ? ADMIN_HOME : DEALER_HOME);
        a.setAttribute('data-i18n', 'nav.dealerPortal'); a.removeAttribute('data-link'); a.setAttribute('data-state', 'portal');
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });   // 뒤로 가기 캐시에 남은 이전 상태 방지
})();
