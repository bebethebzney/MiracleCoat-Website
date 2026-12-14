/* V223 핵심 특징 카드 섹션 — 레퍼런스 영상(가로로 넘기는 라운드 이미지 카드 + 하단 제목·설명, 우측 상단 화살표, 하단 점 표시)을 웹 섹션으로 구현.
   내용은 제품 데이터의 whys(제목·설명)를 그대로 쓰고, 강조 문구(feat.hl)는 설명문 안에 이미 있는 글자만 가리킵니다.
   다른 제품에 쓰려면: products-data.js 에 feat 를 넣고, 그 제품 HTML 에 px-feat.css / px-feat.js 를 연결하면 됩니다. */
window.PX_FEAT = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mark(d, hl) {
    var s = esc(d); if (!hl) return s;
    var h = esc(hl), i = s.indexOf(h); if (i < 0 || s.indexOf(h, i + 1) >= 0) return s;
    return s.slice(0, i) + '<mark>' + h + '</mark>' + s.slice(i + h.length);
  }
  function html(P) {
    var F = P.feat, W = P.whys || [], n = W.length;
    var cards = W.map(function (w, i) {
      return '<li class="pf-c" id="pf-c' + i + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + ' of ' + n + '">'
        + '<img src="' + esc(F.imgs[i]) + '" alt="' + esc((F.alts || [])[i] || '') + '" width="1200" height="1200" loading="lazy" decoding="async" draggable="false" style="object-position:' + esc((F.pos || [])[i] || '50% 55%') + '">'
        + '<div class="pf-tx"><h3>' + esc(w.t) + '</h3><p>' + mark(w.d, (F.hl || [])[i]) + '</p></div></li>';
    }).join('');
    var dots = W.map(function (w, i) { return '<button type="button" class="pf-dt" data-i="' + i + '" aria-label="Go to feature ' + (i + 1) + '"></button>'; }).join('');
    var AL = '<svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M19 6H1M5 1 1 6l4 5"/></svg>';
    var AR = '<svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 6h18M15 1l4 5-4 5"/></svg>';
    return '<section class="px-light pf" id="px-feat" aria-labelledby="px-feat-h"><div class="px-in pf-hd"><div><p class="px-eb">' + esc(P.whyEyebrow) + '</p><h2 id="px-feat-h">' + esc(P.whyTitle) + '</h2></div>'
      + '<div class="pf-ar"><button type="button" class="pf-b" id="pfPrev" aria-label="Previous feature">' + AL + '</button><button type="button" class="pf-b" id="pfNext" aria-label="Next feature">' + AR + '</button></div></div>'
      + '<div class="pf-tr" id="pfTr" role="region" aria-roledescription="carousel" aria-label="' + esc(P.whyTitle) + '" tabindex="0"><ol class="pf-l">' + cards + '</ol></div>'
      + '<div class="px-in"><div class="pf-dts">' + dots + '</div></div></section>';
  }
  function init(root) {
    var sec = root.querySelector('#px-feat'); if (!sec) return;
    var tr = sec.querySelector('#pfTr'), cs = [].slice.call(sec.querySelectorAll('.pf-c')), dts = [].slice.call(sec.querySelectorAll('.pf-dt')),
        pv = sec.querySelector('#pfPrev'), nx = sec.querySelector('#pfNext'), n = cs.length, cur = 0, tick = 0;
    var rm = matchMedia('(prefers-reduced-motion: reduce)');
    function step() { return n > 1 ? cs[1].offsetLeft - cs[0].offsetLeft : tr.clientWidth; }
    function upd() {
      tick = 0;
      var max = tr.scrollWidth - tr.clientWidth, i = Math.round(tr.scrollLeft / step());
      if (tr.scrollLeft >= max - 2) i = n - 1;
      cur = Math.max(0, Math.min(n - 1, i));
      dts.forEach(function (d, k) { d.classList.toggle('on', k === cur); d.setAttribute('aria-current', k === cur ? 'true' : 'false'); });
      pv.disabled = tr.scrollLeft <= 2; nx.disabled = tr.scrollLeft >= max - 2;
    }
    function go(i) { i = Math.max(0, Math.min(n - 1, i)); tr.scrollTo({ left: i * step(), behavior: rm.matches ? 'auto' : 'smooth' }); }
    tr.addEventListener('scroll', function () { if (!tick) tick = requestAnimationFrame(upd); }, { passive: true });
    pv.addEventListener('click', function () { go(cur - 1); });
    nx.addEventListener('click', function () { go(cur + 1); });
    dts.forEach(function (d) { d.addEventListener('click', function () { go(+d.dataset.i); }); });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } });
    /* 마우스 드래그로 넘기기(터치는 기본 스와이프) */
    var dn = false, sx = 0, sl = 0, moved = false;
    tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dn = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!dn) return; var d = e.clientX - sx; if (Math.abs(d) > 4) { moved = true; tr.classList.add('drag'); } tr.scrollLeft = sl - d; });
    window.addEventListener('pointerup', function () { if (!dn) return; dn = false; tr.classList.remove('drag'); if (moved) go(Math.round(tr.scrollLeft / step())); });
    window.addEventListener('resize', upd);
    upd();
  }
  return { html: html, init: init };
})();
