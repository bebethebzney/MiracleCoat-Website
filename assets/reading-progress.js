/* V322 · 읽기 진행 막대 (공개 페이지 전용)
   · 맨 위 0% → 맨 아래 100%. 진행률 = 스크롤 위치 ÷ (문서 전체 높이 − 화면 높이). 고정 헤더는 문서 높이에 포함되지 않으므로 값이 왜곡되지 않습니다.
   · 이미지·영상 로딩, 글꼴 로딩, 창 크기 변경으로 높이가 바뀌면 ResizeObserver/이벤트로 다시 계산합니다.
   · 페이지를 새로 열면 새로 계산되고, 뒤로 가기(bfcache 복원)에서도 pageshow 에서 다시 계산합니다.
   · 숫자·글자 없이 2px 막대만 사용(장식 없음). 마우스·터치 조작을 가로막지 않습니다(pointer-events:none). */
(function () {
  'use strict';
  if (window.__mcReadProg) return; window.__mcReadProg = 1;
  var st = document.createElement('style');
  st.textContent = '.mc-rp{position:fixed;top:0;left:0;right:0;height:2px;z-index:70;pointer-events:none;overflow:hidden}'
    + '.mc-rp i{display:block;height:100%;width:100%;background:#f4f3f0;mix-blend-mode:difference;transform:scaleX(0);transform-origin:0 50%;transition:transform .12s linear;will-change:transform}'
    + '@media (prefers-reduced-motion:reduce){.mc-rp i{transition:none}}'
    + '@media print{.mc-rp{display:none}}';
  document.head.appendChild(st);
  var bar = document.createElement('div'); bar.className = 'mc-rp'; bar.setAttribute('aria-hidden', 'true');
  var fill = document.createElement('i'); bar.appendChild(fill); document.body.appendChild(bar);
  var raf = 0, last = -1;
  function calc() {
    raf = 0;
    var de = document.documentElement, y = window.pageYOffset || de.scrollTop || 0;
    var max = Math.max(de.scrollHeight, document.body ? document.body.scrollHeight : 0) - window.innerHeight;
    var p = max > 1 ? y / max : 0;
    if (max - y < 2 && max > 1) p = 1;
    p = p < 0 ? 0 : p > 1 ? 1 : p;
    if (Math.abs(p - last) > 0.0004) { last = p; fill.style.transform = 'scaleX(' + p.toFixed(4) + ')'; }
  }
  function req() { if (!raf) raf = requestAnimationFrame(calc); }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  addEventListener('load', req);
  addEventListener('pageshow', function () { last = -1; req(); });
  addEventListener('popstate', req);
  addEventListener('hashchange', req);
  /* 높이가 바뀌는 모든 경우(이미지·영상 로딩, 아코디언, 글꼴) */
  if ('ResizeObserver' in window) { var ro = new ResizeObserver(req); ro.observe(document.documentElement); ro.observe(document.body); }
  document.addEventListener('load', req, true);          /* img/iframe load (캡처) */
  document.addEventListener('loadedmetadata', req, true); /* video */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(req);
  calc();
})();
