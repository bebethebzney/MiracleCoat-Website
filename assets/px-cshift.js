/* V322 Miracle ColorShield — 3D 컬러 선택 인터랙션 (ColorShield 상세 페이지 전용, "See the difference" 영역).
   · 이전(V215~V247)의 "19색 사진 프레임 전환" 방식을 대체합니다. 3D 차량(Range Rover Sport 2018 GLB)을 WebGL(three.js)로 실시간 렌더링합니다.
   · 색상은 실제 ColorShield 샘플 영상(IMG_5009 / IMG_5010)에서 추정한 22색입니다(공식 색상 코드가 아닌 영상 추정값).
   · 동작: 스와치 선택 → 차체 도장면(Polar_White 재질)만 새 색으로 전환(약 0.5초). 유리·휠·타이어·램프 재질은 그대로.
     모델은 1회만 로드하고, 색 변경은 재질 값만 바꿉니다. 좌우 드래그(마우스·터치)로 차량을 회전합니다.
   · three.js 번들(assets/cs3d.js, 약 575KB)과 모델 스크립트(assets/cs3d-model.js, 약 2.6MB)는 이 섹션이 화면 근처에 올 때 한 번만 불러옵니다.
   · 키보드: 스와치 ← → ↑ ↓ Home End / 차량 캔버스 ← →. */
window.PX_CSHIFT = (function () {
  'use strict';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function rgb(h) { return parseInt(h.slice(1, 3), 16) + ', ' + parseInt(h.slice(3, 5), 16) + ', ' + parseInt(h.slice(5, 7), 16); }
  function start(C) { var i = 0; C.colors.forEach(function (c, k) { if (c.code === C.start) i = k; }); return i; }
  function html(C) {
    var s0 = start(C), c0 = C.colors[s0];
    return '<div class="cs" id="cs">'
      + '<div class="cs-st" id="csSt" style="--cs-ar:' + (C.ar || '16/8.4') + '">'
      + '<canvas class="cs-cv" id="csCv" tabindex="0" role="img" aria-label="' + esc(C.alt || '') + '"></canvas>'
      + '<div class="cs-ld" id="csLd" role="status" aria-live="polite"><span class="cs-bar"><i id="csBar"></i></span><span class="cs-lt">' + esc(C.loading || 'Loading 3D model') + '</span></div>'
      + '<p class="cs-er" id="csEr" hidden>' + esc(C.fallback || '3D preview is not available on this device.') + '</p>'
      + '</div>'
      + '<div class="cs-ui"><p class="cs-cur" aria-live="polite"><b id="csName">' + esc(c0.name) + '</b><span class="cs-cd" id="csCode">' + esc(c0.code.replace('MC', 'MC ')) + '</span></p>'
      + '<div class="cs-swx" id="csSwx"><div class="cs-sw" id="csSw" role="radiogroup" aria-label="' + esc(C.groupLabel || 'Choose a color') + '">'
      + C.colors.map(function (c, i) {
          return '<button type="button" class="cs-s' + (i === s0 ? ' is-on' : '') + '" role="radio" aria-checked="' + (i === s0) + '" tabindex="' + (i === s0 ? 0 : -1) + '" data-i="' + i + '" data-c="' + esc(c.code) + '" aria-label="' + esc(c.name + ', ' + c.code.replace('MC', 'MC ')) + '" title="' + esc(c.name + ' · ' + c.code.replace('MC', 'MC ')) + '"><i style="background:' + c.hex + '"></i></button>';
        }).join('')
      + '</div></div><button type="button" class="cs-more" id="csMore" aria-expanded="false" aria-controls="csSwx" hidden>View more</button>'
      + '<p class="cs-hint">' + String(C.hint || '').split('\n').map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</p></div></div>';
  }
  function init(root, C) {
    var st = root.querySelector('#csSt'); if (!st) return;
    var cv = root.querySelector('#csCv'), ld = root.querySelector('#csLd'), bar = root.querySelector('#csBar'), er = root.querySelector('#csEr');
    var sw = [].slice.call(root.querySelectorAll('#csSw .cs-s')), nm = root.querySelector('#csName'), cd = root.querySelector('#csCode');
    var cur = start(C), V = null, booted = false;
    var swx = root.querySelector('#csSwx'), more = root.querySelector('#csMore'), open = false;
    /* 2줄 접기/펼치기: 스와치의 실제 줄(offsetTop)을 측정해 2번째 줄 하단까지만 보이게 함 */
    function rows() { var tops = []; sw.forEach(function (b) { if (tops.indexOf(b.offsetTop) < 0) tops.push(b.offsetTop); }); return tops; }
    function layout() {
      var tops = rows(), need = tops.length > 2; more.hidden = !need;
      if (!need) { swx.style.height = ''; sw.forEach(function (b) { b.inert = false; }); return; }
      var last = sw[sw.length - 1], r2 = tops[1], h2 = r2 + sw[0].offsetHeight;
      swx.style.height = (open ? last.offsetTop + last.offsetHeight : h2) + 'px';
      sw.forEach(function (b) { b.inert = !open && b.offsetTop > r2; });
      more.textContent = open ? 'View less' : 'View more'; more.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    function toggle(v) { open = v; layout(); }
    more.addEventListener('click', function () { toggle(!open); });
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(swx); else window.addEventListener('resize', layout);
    layout();
    function paint(instant) { var c = C.colors[cur]; if (V) V.setColor(c.hex, c.finish, instant); }
    function pick(i, focus) {
      i = Math.max(0, Math.min(sw.length - 1, i)); if (i === cur && !focus) return;
      sw[cur].classList.remove('is-on'); sw[cur].setAttribute('aria-checked', 'false'); sw[cur].tabIndex = -1;
      cur = i; sw[cur].classList.add('is-on'); sw[cur].setAttribute('aria-checked', 'true'); sw[cur].tabIndex = 0;
      if (!open && rows().length > 2 && sw[cur].offsetTop > rows()[1]) toggle(true);
      var c = C.colors[cur]; nm.textContent = c.name; cd.textContent = c.code.replace('MC', 'MC ');
      st.setAttribute('data-finish', c.finish); paint(false); if (focus) sw[cur].focus();
    }
    sw.forEach(function (b) { b.addEventListener('click', function () { pick(+b.getAttribute('data-i')); }); });
    root.querySelector('#csSw').addEventListener('keydown', function (e) {
      var k = e.key, i = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') i = (cur + 1) % sw.length; else if (k === 'ArrowLeft' || k === 'ArrowUp') i = (cur - 1 + sw.length) % sw.length;
      else if (k === 'Home') i = 0; else if (k === 'End') i = sw.length - 1;
      if (i === null) return; e.preventDefault(); pick(i, true);
    });
    function fail() { ld.hidden = true; er.hidden = false; cv.style.display = 'none'; }
    function load(src, cb) { var s = document.createElement('script'); s.src = src; s.async = true; s.onerror = fail; s.onload = cb; document.head.appendChild(s); }
    function boot() {
      if (booted) return; booted = true; var got = 0;
      /* V322~: 3D 모델은 파일을 fetch 하지 않고 스크립트(cs3d-model.js)로 불러옵니다.
         V322: 모델 = 첨부 Range Rover Sport 2018 GLB 경량화본(차체 재질 'Car Paint' 만 색상 변경).
         HTML 을 더블클릭(file://)으로 열면 브라우저가 fetch 를 막아 모델이 안 뜨던 문제의 수정입니다. */
      function go() {
        if (++got < 2) { bar.style.width = '45%'; return; }
        if (!window.PX_CS3D || !window.PX_CS3D_GLB) return fail();
        bar.style.width = '80%';
        V = window.PX_CS3D.start({ canvas: cv, stage: st, glbData: window.PX_CS3D_GLB, interData: window.PX_CS3D_INT,
          onReady: function () { bar.style.width = '100%'; window.PX_CS3D_GLB = null; window.PX_CS3D_INT = null; ld.classList.add('is-done'); setTimeout(function () { ld.hidden = true; }, 500); st.classList.add('is-ready'); },
          onError: fail });
        if (!V) return fail(); paint(true);
      }
      load(C.lib, go); load(C.model, go);
    }
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); boot(); } }, { rootMargin: '700px 0px' }); io.observe(st); } else boot();
    window.PX_CSHIFT.state = function () { var c = C.colors[cur]; var v = V ? V.state() : {}; return { cur: cur, n: sw.length, code: c.code, name: c.name, hex: c.hex, finish: c.finish, view: v }; };
    window.PX_CSHIFT.view = function () { return V; };
  }
  return { html: html, init: init };
})();
