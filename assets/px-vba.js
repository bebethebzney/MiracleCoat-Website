/* V322 Miracle Vision — 전면 유리 BEFORE / AFTER 좌우 슬라이더 (Vision 상세 페이지 전용).
   · 첨부 원본 2장(media/vision-glass-before.jpg / vision-glass-after.jpg)을 보정·변형 없이 그대로 사용.
   · 같은 크기·같은 위치(inset:0, object-fit:cover, 같은 박스)로 겹쳐서 clip-path 로만 드러냄 → 자동차·배경은 움직이지 않음.
   · 왼쪽 = BEFORE, 오른쪽 = AFTER. 중앙 세로선 + 핸들 드래그(마우스/터치/키보드). 라벨은 각자 이미지 영역 안에 고정. */
window.PX_VBA = (function () {
  'use strict';
  var CL = '<svg viewBox="0 0 7 12" aria-hidden="true"><path d="M6 1L1 6l5 5"/></svg>', CR = '<svg viewBox="0 0 7 12" aria-hidden="true"><path d="M1 1l5 5-5 5"/></svg>';
  var B = 'media/vision-glass-before.jpg', A = 'media/vision-glass-after.jpg';
  function html() {
    return '<div class="vba" id="pxVba"><div class="vba-st" id="vbaSt" role="group" aria-label="Windshield before and after: drag to compare">'
      + '<div class="vba-l vba-b"><img src="' + B + '" alt="Car with a scratched, hazy windshield (before Miracle Vision)" width="2560" height="1440" decoding="async" draggable="false"><span class="vba-tag">Before</span></div>'
      + '<div class="vba-l vba-a"><img src="' + A + '" alt="Same car with a clear windshield (after Miracle Vision)" width="2560" height="1440" decoding="async" draggable="false"><span class="vba-tag">After</span></div>'
      + '<span class="vba-ln" aria-hidden="true"></span>'
      + '<span class="vba-kn" id="vbaKn" role="slider" tabindex="0" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Before and After shown equally" aria-label="Before and after position">' + CL + CR + '</span>'
      + '</div></div>';
  }
  function init(root) {
    var box = root.querySelector('#pxVba'); if (!box) return;
    var st = box.querySelector('#vbaSt'), kn = box.querySelector('#vbaKn');
    var mq = matchMedia('(prefers-reduced-motion: reduce)'), cur = 50, tgt = 50, raf = 0, drag = false, start = null;
    function paint(v) {
      st.style.setProperty('--x', v.toFixed(2) + '%');
      kn.setAttribute('aria-valuenow', Math.round(v));
      kn.setAttribute('aria-valuetext', v < 3 ? 'Before' : v > 97 ? 'After' : Math.round(v) + '% from left');
    }
    function tick() { cur += (tgt - cur) * (mq.matches ? 1 : .35); if (Math.abs(tgt - cur) < .05) cur = tgt; paint(cur); raf = cur === tgt ? 0 : requestAnimationFrame(tick); }
    function go(v) { tgt = Math.max(0, Math.min(100, v)); if (!raf) raf = requestAnimationFrame(tick); }
    function pct(e) { var r = st.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; }
    function stop(e) { if (e.type === 'lostpointercapture' && e.target !== st) return;   /* 터치의 암묵적 캡처가 st 로 옮겨질 때 오는 이벤트는 무시 */
      if (!drag && !start) return; drag = false; start = null; st.classList.remove('is-drag'); try { st.releasePointerCapture(e.pointerId); } catch (_) {} }
    function begin(e) { drag = true; start = null; st.classList.add('is-drag'); try { st.setPointerCapture(e.pointerId); } catch (_) {} go(pct(e)); }
    st.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      if (e.pointerType === 'mouse' || e.target === kn || (kn.contains && kn.contains(e.target))) begin(e);
      else start = { x: e.clientX, y: e.clientY };   /* 터치: 세로 스크롤과 구분 — 가로로 움직이면 슬라이더 시작 */
    });
    st.addEventListener('pointermove', function (e) {
      if (drag) { go(pct(e)); return; }
      if (start && Math.abs(e.clientX - start.x) > 7 && Math.abs(e.clientX - start.x) > Math.abs(e.clientY - start.y)) begin(e);
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { st.addEventListener(n, stop); });
    kn.addEventListener('keydown', function (e) {
      var d = { ArrowLeft: -2, ArrowDown: -2, ArrowRight: 2, ArrowUp: 2, PageDown: -10, PageUp: 10 }[e.key];
      if (d) { e.preventDefault(); go(tgt + d); } else if (e.key === 'Home') { e.preventDefault(); go(0); } else if (e.key === 'End') { e.preventDefault(); go(100); }
    });
    paint(50);
    window.PX_VBA.go = go; window.PX_VBA.state = function () { return { v: Math.round(cur * 10) / 10 }; };
  }
  return { html: html, init: init, state: function () { return {}; } };
})();
