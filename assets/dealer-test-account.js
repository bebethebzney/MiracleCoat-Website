/* ═════ 개인 전용 테스트 로그인 (V223) — 목업 단계 전용, 실제 인증 계정이 아닙니다 ═════
 * · ID·비밀번호는 이 파일에 없습니다. PBKDF2-SHA256 해시만 있어 파일을 봐도 비밀번호를 알 수 없습니다(그래도 보안 기능은 아님).
 * · 계정 2개(V223): 'platinum'=기존 이력 있는 Platinum 계정, 'new'=가입 직후 이력 없는 신규 딜러 계정. 둘 다 'dealer' 역할. 관리자 권한 없음(관리자 화면은 403).
 * · 일반 회원가입/로그인 흐름과 별개. 로그인 페이지는 DEALER_TEST_ACCOUNT_ONLY=true 일 때 이 계정만 통과시킵니다.
 * · 운영 전 제거: (1) 이 파일 삭제 (2) V322dealer-login.html 의 <script src="assets/dealer-test-account.js"> 한 줄 삭제 (3) DEALER_PREVIEW_SESSION=false.
 * · 계정 교체: 새 ID/비밀번호로 해시를 다시 만들어 아래 값을 교체(README 참고). */
window.MC_TEST_ACCOUNTS = [
  { profile: 'platinum', role: 'dealer', label: 'Test account · Existing dealer (Platinum)', iter: 210000, salt: '2337f9f6f2c29bc5321333c90f2b0823', hash: 'c2d62e5e30c77902121115662152c0b644521b852937b853e4e3e0b46676d75c' },
  { profile: 'new', role: 'dealer', label: 'Test account · New dealer (no history)', iter: 210000, salt: 'd928a8779a4e3f872209c9c19c7ff252', hash: '3da147aa9b1f1fcab11d13eec395ea58ce6cfc26367fe72237eb5fd8cd0a3068' },
  { profile: 'platinum', role: 'admin', label: 'Test account · Admin (mock)', iter: 210000, salt: '1df13458bc67e169a75c510b614e7d78', hash: 'b5d48b160c06f68f9120c1ff6b974644254fd7962347d21145105e0fed85ed03' },
  { profile: 'platinum', role: 'superadmin', label: 'Test account · Super Admin (mock)', iter: 210000, salt: 'bb2f97747389f23f6a8c6026c5c17a13', hash: '9a2dbf48466c149efcb664965508e3716f44858181e72c3758ca5f3f52ed5360' }
];
window.mcVerifyTestAccount = function (id, pw) {
  var S = window.crypto && window.crypto.subtle;
  if (!S) return Promise.resolve({ ok: false, reason: 'nocrypto' });
  var enc = new TextEncoder(), key = id.trim().toLowerCase() + ':' + pw;
  function check(A) {
    var salt = new Uint8Array(A.salt.match(/../g).map(function (x) { return parseInt(x, 16); }));
    return S.importKey('raw', enc.encode(key), 'PBKDF2', false, ['deriveBits'])
      .then(function (k) { return S.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: A.iter }, k, 256); })
      .then(function (b) { var hex = Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); return hex === A.hash; });
  }
  return Promise.all(window.MC_TEST_ACCOUNTS.map(check)).then(function (r) {
    var i = r.indexOf(true); return i > -1 ? { ok: true, profile: window.MC_TEST_ACCOUNTS[i].profile, role: window.MC_TEST_ACCOUNTS[i].role || 'dealer' } : { ok: false };
  }).catch(function () { return { ok: false, reason: 'nocrypto' }; });
};
