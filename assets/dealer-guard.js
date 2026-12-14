/* ═════ Dealer area guard (V223) — MOCK ═════
 * 이 파일은 "프런트엔드 안내용" 가드입니다. 보안 기능이 아닙니다(브라우저에서 우회 가능).
 * 실제 서비스에서는 서버가 (1) 세션 쿠키(HttpOnly/Secure/SameSite)를 검증하고 (2) 역할(dealer/admin)을 검증한 뒤에만
 * 이 페이지들과 데이터 API를 내려줘야 합니다. 아래 checkSession() 한 곳만 서버 세션 확인 API 호출로 교체하면 됩니다.
 * <script src="assets/dealer-guard.js" data-role="dealer|admin"></script> 를 <head>에 두면 확인 전까지 화면을 숨깁니다. */
(function(){
  var DEALER_SERVER_AUTH = false;           // true 로 바꾸고 checkSession()을 서버 호출로 교체
  var KEY = 'mcDealerSession', LOGIN = 'V322dealer-login.html', PUBLIC_HOME = 'V322miraclecoat-integrated-preview.html';
  var HOME = 'V322dealer-home.html', ADMIN_HOME = 'V322admin.html', TTL = 30*60*1000; // 모의 만료 30분(정책 미정)
  function isAdm(r){ return r==='admin' || r==='superadmin'; }   // V322: Admin / Super Admin
  var me = document.currentScript, need = (me && me.getAttribute('data-role')) || 'dealer';
  var st = document.createElement('style'); st.id = 'dg-hide'; st.textContent = 'html{visibility:hidden}'; document.head.appendChild(st);
  function now(){ return Date.now(); }
  function read(){ try{ return JSON.parse(sessionStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  function write(s){ try{ sessionStorage.setItem(KEY, JSON.stringify(s)); }catch(e){} }
  // ── 서버 연동 시 교체할 단 하나의 지점 ──
  function checkSession(){
    if(DEALER_SERVER_AUTH){ /* 예: fetch('/api/session',{credentials:'include'}) → {ok, role, name} */ }
    var s = read(); if(!s || !s.exp || s.exp < now()) return null; return s;
  }
  function safeNext(n){ return /^V322dealer-[a-z0-9-]+\.html(#[\w-]*)?$/.test(n||'') && !/dealer-(login|signup)/.test(n); }
  function goLogin(expired){
    var here = location.pathname.split('/').pop() + (location.hash||'');
    var u = LOGIN + '?' + (expired ? 'expired=1&' : '') + (safeNext(here) ? 'next=' + encodeURIComponent(here) : '');
    location.replace(u.replace(/[?&]$/,''));
  }
  var s = checkSession();
  var API = window.MCDealer = {
    role: s && s.role, name: s && s.name, test: !!(s && s.test),
    session: checkSession,
    forbidden: false,
    login: function(role, name){ var s = {demo:1, role: role||'dealer', name: name||'Jamie L.', exp: now()+TTL}; write(s); return s; },
    logout: function(){ try{ sessionStorage.removeItem(KEY); sessionStorage.removeItem('mcDealerCart'); sessionStorage.removeItem('mcDealerCart_new'); }catch(e){} location.replace(PUBLIC_HOME); },
    home: function(role){ return isAdm(role) ? ADMIN_HOME : HOME; },
    publicHome: PUBLIC_HOME, loginUrl: LOGIN
  };
  if(!s){ goLogin(!!read()); return; }                         // 세션 없음/만료 → 로그인
  if(need==='dealer' && isAdm(s.role)){ location.replace(ADMIN_HOME); return; }
  if(need==='admin' && !isAdm(s.role)){ API.forbidden = true; }  // 403 화면은 dealer-area.js 가 그림
  s.exp = now()+TTL; write(s);                                  // 이동할 때마다 만료 연장(슬라이딩)
  document.addEventListener('DOMContentLoaded', function(){ var h=document.getElementById('dg-hide'); if(h) h.remove(); });
  setInterval(function(){ if(!checkSession()) goLogin(true); }, 5000);   // 열려 있는 동안 만료 감지
  window.addEventListener('pageshow', function(e){ if(e.persisted && !checkSession()) goLogin(true); }); // 뒤로가기 캐시 차단
})();
