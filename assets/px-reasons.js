/* V223 여섯 가지 이유 섹션 — 좌측 차량 이미지(화면 왼쪽 끝) + 우측 6개 항목을 원호(회전형) 눈금 위에 한 번에 배치.
   내용은 제품 데이터의 whys(제목·설명)를 그대로 쓰고, 강조 문구(reasons.hl)는 설명문 안에 이미 있는 글자만 가리킵니다.
   다른 제품에 쓰려면: products-data.js 에 reasons 를 넣고, 그 제품 HTML 에 px-reasons.css / px-reasons.js 를 연결하면 됩니다. */
window.PX_REASONS = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mark(d, hl) {                       /* 설명문 전체를 그대로 두고, 강조할 글자만 <mark> 로 감쌈 */
    var s = esc(d); if (!hl) return s;
    var h = esc(hl), i = s.indexOf(h); if (i < 0 || s.indexOf(h, i + 1) >= 0) return s;
    return s.slice(0, i) + '<mark>' + h + '</mark>' + s.slice(i + h.length);
  }
  function html(P) {
    var R = P.reasons, W = P.whys || [], n = W.length, A = 24, T = A * (n - 1) / 2, k = 1 - Math.cos(T * Math.PI / 180), d2r = Math.PI / 180;
    function dx(th) { return (1 - Math.cos(th * d2r)) / k; }          /* 0(가운데, 차량에 가장 가까움) ~ 1(위·아래 끝) */
    var pts = [], j, y, th;
    for (j = 0; j <= 48; j++) { y = j / 48; th = (y * n - n / 2) * A; pts.push((dx(th) * 100).toFixed(2) + ' ' + (y * 100).toFixed(2)); }
    var path = 'M' + pts.join(' L');
    var li = W.map(function (w, i) {
      var x = dx((i + .5 - n / 2) * A);
      return '<li class="pr-it" style="--dx:' + x.toFixed(4) + '"><i class="pr-dot" aria-hidden="true"></i><span class="pr-no" aria-hidden="true">0' + (i + 1) + '</span>'
        + '<div class="pr-tx"><h3>' + esc(w.t) + '</h3><p>' + mark(w.d, (R.hl || [])[i]) + '</p></div></li>';
    }).join('');
    return '<section class="px-light pr" id="px-reasons" aria-labelledby="px-reasons-h" style="--n:' + n + '"><div class="pr-g">'
      + '<figure class="pr-m"><picture><source srcset="' + esc(R.img) + '" type="image/webp"><img src="' + esc(R.fallback || '') + '" alt="' + esc(R.alt || '') + '" width="' + R.w + '" height="' + R.h + '" decoding="async" draggable="false"></picture></figure>'
      + '<div class="pr-c"><div class="pr-hd"><p class="px-eb">' + esc(P.whyEyebrow) + '</p><h2 id="px-reasons-h">' + esc(P.whyTitle) + '</h2></div>'
      + '<div class="pr-ring"><svg class="pr-arc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="' + path + '" vector-effect="non-scaling-stroke"/></svg>'
      + '<ol class="pr-l">' + li + '</ol></div></div></div></section>';
  }
  return { html: html };
})();
