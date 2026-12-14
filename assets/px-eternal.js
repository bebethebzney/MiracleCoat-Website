/* V322 Miracle Eternal — 전용 섹션(Color cap sheet · Unlimited warranty)과 이미지 자리 표시.
   · P.eternal 이 있는 제품(Miracle Eternal)에서만 product-page.js 가 호출합니다. 다른 제품 페이지에는 영향이 없습니다.
   · 이미지·영상 파일은 사용하지 않습니다. 빈 자리에는 권장 이미지 크기만 표시합니다. */
window.PX_ETERNAL = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var AR = '<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
  /* 이미지 자리 — label: 용도, rec: 권장 크기, ratio: 표시 비율 */
  function ph(label, rec, ratio, extra) {
    return '<div class="pe-ph" role="img" aria-label="Image placeholder: ' + esc(label) + '"><div class="pe-pi"><b>IMAGE PLACEHOLDER</b><em>' + esc(label) + '</em>'
      + '<span>Recommended Image Size: ' + esc(rec) + '</span>' + (ratio ? '<span class="pe-r">Ratio ' + esc(ratio) + (extra ? ' \u00b7 ' + esc(extra) : '') + '</span>' : '') + '</div></div>';
  }
  /* V322: COLOR CAP SHEET 소개 — 텍스트 3줄 + 은은한 배경 영상만. 도형·컬러 블록·박스 없음.
     영상 위에 단색 어두운 오버레이(.pe-cap-sh)를 얹어 글자 대비 확보. 영상 로딩 실패 시 기존 배경색(#08080a) 유지. */
  function cap(P) {
    var E = P.eternal, V = E.capVideo;
    return '<section class="pe-cap" id="pe-cap" aria-labelledby="pe-cap-h"><div class="pe-cap-bg" aria-hidden="true"><video id="peCapV" muted loop playsinline preload="none" poster="' + esc(V.poster) + '" tabindex="-1"><source src="' + esc(V.mp4) + '" type="video/mp4"></video><span class="pe-cap-sh"></span></div>'
      + '<div class="px-in"><h2 id="pe-cap-h">' + esc(E.capTitle) + '</h2><p class="pe-cc">' + esc(E.capCopy) + '</p><p class="pe-b">' + esc(E.capText) + '</p></div></section>';
  }
  function initCapBg(root) {
    var v = root.querySelector('#peCapV'); if (!v) return;
    var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, sd = navigator.connection && navigator.connection.saveData;
    v.muted = true; v.addEventListener('playing', function () { v.classList.add('on'); });
    if (rm || sd) return;
    if (!('IntersectionObserver' in window)) { v.preload = 'auto'; var q = v.play(); if (q && q.catch) q.catch(function () {}); return; }
    new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); }); }, { rootMargin: '200px 0px' }).observe(v.parentNode);
  }
  function warranty(P) {
    var E = P.eternal;
    return '<section class="pe-war" id="pe-war" aria-labelledby="pe-war-h"><div class="px-in"><p class="px-eb">' + esc(E.warEyebrow) + '</p><h2 id="pe-war-h">' + esc(E.warTitle) + '</h2><p class="pe-b">' + esc(E.warSub) + '</p>'
      + '<a class="px-pill" href="' + esc(E.warLink) + '">' + esc(E.warLinkText) + ' ' + AR + '</a></div></section>';
  }
  /* V322: Thickness 칸 안의 COLOR CAP SHEET INCLUDED 버튼 + 단면 팝오버(레이어 강조·설명). 호버(마우스)·포커스·탭 모두 지원 */
  function capBtn(P) {
    return '<button type="button" class="pe-capb" id="peCapB" aria-expanded="false" aria-controls="peCapP"><span>' + esc(P.eternal.capLabel) + '</span><i aria-hidden="true"></i></button>';
  }
  function capPop(P) {
    return '<div class="pe-capp" id="peCapP" role="region" aria-label="Color cap sheet" hidden>'
      + '<svg class="pe-cs" viewBox="0 0 200 64" aria-hidden="true" focusable="false"><rect class="pe-cs-f" x="1" y="1" width="198" height="40"/><rect class="pe-cs-c" x="1" y="45" width="198" height="18"/></svg>'
      + '<ul class="pe-cl" aria-hidden="true"><li class="pe-cl-f">Film</li><li class="pe-cl-c">Color cap sheet</li></ul>'
      + '<p>' + esc(P.eternal.capDesc) + '</p></div>';
  }
  function initCap(root) {
    var b = root.querySelector('#peCapB'), p = root.querySelector('#peCapP'); if (!b || !p) return;
    var hov = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)'), t = 0, pinned = false;
    function show(on) { clearTimeout(t); b.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) { p.hidden = false; requestAnimationFrame(function () { p.classList.add('on'); }); } else { p.classList.remove('on'); t = setTimeout(function () { if (b.getAttribute('aria-expanded') !== 'true') p.hidden = true; }, 200); } }
    b.addEventListener('click', function (e) { e.stopPropagation(); pinned = !pinned; show(pinned); });   /* 호버로 열린 뒤 클릭하면 고정, 한 번 더 누르면 닫힘 */
    b.addEventListener('mouseenter', function () { if (hov && hov.matches) show(true); });
    b.addEventListener('mouseleave', function () { if (hov && hov.matches && !pinned) t = setTimeout(function () { show(false); }, 120); });
    p.addEventListener('mouseenter', function () { clearTimeout(t); });
    p.addEventListener('mouseleave', function () { if (hov && hov.matches && !pinned) show(false); });
    b.addEventListener('focus', function () { if (hov && hov.matches) show(true); });
    b.addEventListener('blur', function () { if (!pinned) show(false); });
    document.addEventListener('click', function (e) { if (b.getAttribute('aria-expanded') === 'true' && !p.contains(e.target) && e.target !== b) { pinned = false; show(false); } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { pinned = false; show(false); b.focus(); } });
  }
  return { ph: ph, cap: cap, warranty: warranty, capBtn: capBtn, capPop: capPop, initCap: initCap, initCapBg: initCapBg };
})();
