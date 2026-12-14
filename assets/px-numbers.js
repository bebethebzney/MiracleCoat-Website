/* V223 숫자 중심 스크롤 섹션 — 제품 데이터의 numbers 로 만들고(html), 페이지가 그려진 뒤 연결(init).
   다른 제품에 쓰려면: products-data.js 에 numbers 를 넣고, 그 제품 HTML 에 px-numbers.css / px-numbers.js 를 연결하면 됩니다. */
window.PX_NUMBERS = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var DIG = '01234567890123456789'.split('').map(function (n) { return '<i>' + n + '</i>'; }).join('');
  function reel(v) {
    return String(v).split('').map(function (ch) {
      return /\d/.test(ch) ? '<span class="pn-d" data-v="' + ch + '"><span class="pn-r" style="--k:' + (+ch + 10) + '">' + DIG + '</span></span>' : '<span class="pn-c">' + esc(ch) + '</span>';
    }).join('');
  }
  function html(P) {
    var N = P.numbers, it = N.items || [];
    var AR = '<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
    return '<section class="px-num" id="px-num" aria-labelledby="px-num-h" style="--n:' + it.length + '"><div class="pn-sc"><div class="pn-st"><div class="px-in pn-g">'
      + '<div class="pn-t"><div class="pn-hd"><h2 id="px-num-h" class="px-eb">' + esc(N.eyebrow || '') + '</h2><span class="pn-ct" aria-hidden="true"><b id="pnCt">01</b> / 0' + it.length + '</span></div><ol class="pn-rows">'
      + it.map(function (x, i) {
        return '<li class="pn-row on" data-i="' + i + '"><div class="pn-nm"><span class="pn-sr">' + esc(x.v) + ' ' + esc(x.u || '') + '</span><span class="pn-v" aria-hidden="true">' + reel(x.v) + '</span><span class="pn-u" aria-hidden="true">' + esc(x.u || '') + '</span></div>'
          + '<h3 class="pn-l">' + esc(x.l) + '</h3><div class="pn-dw"><div><p class="pn-dd">' + esc(x.d) + '</p></div></div></li>';
      }).join('') + '</ol></div>'
      + '<figure class="pn-m"><img class="pn-car" src="' + esc(N.img) + '" alt="' + esc(N.alt || '') + '" width="' + (N.w || 794) + '" height="' + (N.h || 606) + '" decoding="async" draggable="false"></figure>'
      + '</div></div></div><div class="px-in pn-after"><a class="px-pill" href="' + esc(N.cta || '#px-det') + '">' + esc(N.ctaLabel || 'View full specifications') + ' ' + AR + '</a>' + (N.foot ? '<p class="pn-fn">' + esc(N.foot) + '</p>' : '') + '</div></section>';
  }
  function init(root) {
    var sec = root.querySelector('#px-num'); if (!sec) return;
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sc = sec.querySelector('.pn-sc'), st = sec.querySelector('.pn-st'), rows = [].slice.call(sec.querySelectorAll('.pn-row')), ct = sec.querySelector('#pnCt'), n = rows.length;
    if (reduce || !n || !('IntersectionObserver' in window)) return;      /* 모션 줄이기: 고정·롤링 없이 모든 숫자를 그대로 보여 줌 */
    sec.classList.add('live');
    var cur = -1, shown = false;
    function roll(row) {
      [].slice.call(row.querySelectorAll('.pn-d')).forEach(function (d, k) {
        var r = d.firstChild, v = +d.getAttribute('data-v');
        r.style.transition = 'none'; r.style.setProperty('--k', 0); void r.offsetWidth;
        r.style.transition = 'transform ' + (1.1 + k * .18) + 's cubic-bezier(.16,.8,.2,1)'; r.style.setProperty('--k', v + 10);
      });
    }
    function set(i) {
      if (i === cur) return; cur = i;
      rows.forEach(function (r, k) { r.classList.toggle('on', k === i); });
      if (ct) ct.textContent = '0' + (i + 1);
      roll(rows[i]);
    }
    rows.forEach(function (r, k) { r.classList.toggle('on', k === 0); });
    var tick = 0;
    function update() {
      tick = 0;
      var r = sc.getBoundingClientRect(), total = sc.offsetHeight - st.offsetHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      sec.style.setProperty('--p', p.toFixed(4));
      if (shown) set(Math.min(n - 1, Math.floor(p * n * .9999)));
    }
    function req() { if (!tick) tick = requestAnimationFrame(update); }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    new IntersectionObserver(function (en, o) { if (en[0].isIntersecting) { shown = true; sec.classList.add('in'); o.disconnect(); update(); } }, { threshold: .3 }).observe(st);
    update();
  }
  return { html: html, init: init };
})();
