/* V223 Miracle Clear 제품 상세 — 히어로 아래: 하나의 12열 그리드 + 하나의 타입 스케일 + 이미지 플레이스홀더(권장 크기·비율 표시).
   내용은 제품 데이터(whys · coat.hl)에서 읽습니다. 이미지 파일은 쓰지 않습니다. */
window.PX_COAT = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function mark(d, hl) {
    var s = esc(d); if (!hl) return s;
    var h = esc(hl), i = s.indexOf(h); if (i < 0 || s.indexOf(h, i + 1) >= 0) return s;
    return s.slice(0, i) + '<mark>' + h + '</mark>' + s.slice(i + h.length);
  }
  /* 이미지 자리 사양 — pc/mb: 1440px·390px 화면에서의 실제 표시 크기(측정값). 나중에 실제 이미지를 넣을 때 이 숫자를 그대로 쓰면 됩니다 */
  var SPEC = {
    s1: { cls: 'r1610', rec: '1920 × 1200px', ratio: '16:10', pc: '871 × 544px', mb: '350 × 438px', mr: '4:5', mrec: '1080 × 1350px' },
    s2: { cls: 'r219', rec: '2520 × 1080px', ratio: '21:9', pc: '1319 × 565px', mb: '350 × 438px', mr: '4:5', mrec: '1080 × 1350px' },
    s3a: { cls: 'r45', rec: '1200 × 1500px', ratio: '4:5', pc: '423 × 529px', mb: '350 × 438px', mr: '4:5', mrec: '1080 × 1350px' },
    s3b: { cls: 'r45', rec: '1200 × 1500px', ratio: '4:5', pc: '423 × 529px', mb: '350 × 438px', mr: '4:5', mrec: '1080 × 1350px' },
    s4: { cls: 'r43', rec: '1800 × 1350px', ratio: '4:3', pc: '647 × 485px', mb: '350 × 263px', mr: '4:3', mrec: '1440 × 1080px' },
    s5: { cls: 'r43', rec: '1800 × 1350px', ratio: '4:3', pc: '647 × 485px', mb: '350 × 263px', mr: '4:3', mrec: '1440 × 1080px' },
    s6: { cls: 'r1610', rec: '1920 × 1200px', ratio: '16:10', pc: '871 × 545px', mb: '350 × 438px', mr: '4:5', mrec: '1080 × 1350px' }
  };
  /* V223: 첨부 이미지(원본 그대로) — 자리 id 별 파일·크기·설명. 모바일에서 4:5 로 크게 잘리는 가로 이미지는 m43/m219 로 원본 비율에 가깝게 */
  var IMG = {"s1": {"f": "Slick_hydrophobic_topcoat.jpg", "w": 1920, "h": 1200, "alt": "Red sports car with water beading on the paint and glass", "m": "m1610"}, "s2": {"f": "02___Ambient_self-healing.jpg", "w": 2520, "h": 1080, "alt": "Orange sports car in side profile, parked in front of a stone building", "m": "m219"}, "s3a": {"f": "03___UV_and_yellowing_protection.jpg", "w": 1200, "h": 1500, "alt": "Front view of a yellow sports car, split down the middle into two tones", "m": ""}, "s3b": {"f": "03___UV_and_yellowing_protection2.jpg", "w": 1200, "h": 1500, "alt": "Close-up of an orange sports car front fender and headlight", "m": ""}, "s4": {"f": "04___Absolute_clarity.jpg", "w": 1800, "h": 1350, "alt": "Rear light bar of a dark red sports car at night", "m": ""}, "s5": {"f": "05___Gloss_enhancement.jpg", "w": 1800, "h": 1350, "alt": "Black luxury SUV, front three-quarter view, in front of a brick wall", "m": ""}, "s6": {"f": "06___Seamless_application.jpg", "w": 1920, "h": 1200, "alt": "A hand smoothing clear film over a car fender", "m": "m1610"}};
  function html(P) {
    var K = P.coat, W = P.whys, HL = K.hl || [];
    function n(i) { return '<span class="pc-n" aria-hidden="true">0' + (i + 1) + '</span>'; }
    function p(i) { return '<p>' + mark(W[i].d, HL[i]) + '</p>'; }
    function tx(i, id) { return '<div class="pc-tx pc-rv">' + n(i) + '<h3' + (id ? ' id="' + id + '"' : '') + '>' + esc(W[i].t) + '</h3>' + p(i) + '</div>'; }
    function slot(id, i, extra) {
      var s = SPEC[id], nm = '0' + (i + 1) + ' · ' + W[i].t, g = IMG[id];
      if (g) return '<figure class="pc-im has ' + s.cls + (g.m ? ' ' + g.m : '') + ' pc-rv' + (extra ? ' ' + extra : '') + '" data-slot="' + id + '"><img src="media/coat/' + g.f + '" alt="' + esc(g.alt) + '" width="' + g.w + '" height="' + g.h + '" loading="lazy" decoding="async" draggable="false"></figure>';
      return '<figure class="pc-im ' + s.cls + ' pc-rv' + (extra ? ' ' + extra : '') + '" data-slot="' + id + '" role="img" aria-label="Image placeholder: ' + esc(nm) + '"><div class="pc-ph">'
        + '<b>IMAGE PLACEHOLDER</b><em>' + esc(nm) + '</em>'
        + '<dl><div><dt>Recommended</dt><dd>' + s.rec + '</dd></div><div><dt>Ratio</dt><dd>' + s.ratio + '</dd></div>'
        + '<div><dt>PC display (1440px)</dt><dd>' + s.pc + '</dd></div>'
        + '<div><dt>Mobile (390px)</dt><dd>' + s.mr + ' · ' + s.mrec + ' · shown ' + s.mb + '</dd></div>'
        + '<div class="pc-lv"><dt>This screen</dt><dd data-live>—</dd></div></dl></div></figure>';
    }
    var AR = '<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
    var ix = W.map(function (w, i) { return '<li><a href="#pc-s' + i + '">' + n(i) + '<span>' + esc(w.t) + '</span>' + AR + '</a></li>'; }).join('');
    function facts(S) {
      return '<div class="pc-fa pc-rv" id="px-facts" aria-label="Key facts">' + S.map(function (f) {
        return '<div class="pc-f"><small>' + esc(f.l) + '</small>' + (f.v ? '<strong>' + esc(f.v) + '</strong>' : '<strong class="px-ph">[TBC]</strong>') + (f.n ? '<span>' + esc(f.n) + '</span>' : '') + '</div>';
      }).join('') + '</div>';
    }
    return ''
      /* V223 브랜드 인트로 — 히어로 영상에 있던 설명(부제 · 설명문 · Key facts)을 영상 바로 아래 검정 영역으로. 라벨(1–4) / 큰 문장(5–12) / Key facts(1–12) */
      + '<section class="pc-sec pc-k0 pc-intro" aria-labelledby="pc-intro-h"><div class="pc-row">'
      + (P.sub ? '<p class="px-eb pc-lb pc-rv">' + esc(P.sub) + '</p>' : '<span></span>')
      + '<p class="pc-st pc-rv" id="pc-intro-h">' + esc(P.lede || '') + '</p>' + facts(P.specs || []) + '</div></section>'
      /* 도입 — 라벨(1–4) / 제목·버튼·목차(5–12) */
      + '<section class="pc-sec pc-k1 pc-in" aria-labelledby="px-why-h"><div class="pc-row"><p class="px-eb pc-lb pc-rv">' + esc(P.whyEyebrow) + '</p><div class="pc-r">'
      + '<h2 id="px-why-h" class="pc-h2 pc-rv">' + esc(P.whyTitle) + '</h2>'
      + '<a class="px-pill pc-rv" href="#px-det">View full specifications ' + AR + '</a>'
      + '<ol class="pc-ix pc-rv">' + ix + '</ol></div></div></section>'
      /* 01 — 옆 배치: 텍스트(1–4) / 이미지(5–12) */
      + '<section class="pc-sec pc-k2 pc-side" id="pc-s0" aria-labelledby="pc-t0"><div class="pc-row">' + tx(0, 'pc-t0') + slot('s1', 0) + '</div></section>'
      /* 02 — 전폭(화면 끝까지) 이미지, 아래에 제목(1–4) / 본문(5–10) */
      + '<section class="pc-sec pc-k0 pc-wide pc-bleed" id="pc-s1" aria-labelledby="pc-t1">' + slot('s2', 1)
      + '<div class="pc-row"><div class="pc-tx pc-tx-a pc-rv">' + n(1) + '<h3 id="pc-t1">' + esc(W[1].t) + '</h3></div><div class="pc-tx pc-tx-b pc-rv">' + p(1) + '</div></div></section>'
      /* 03 — 가는 선 아래: 텍스트(1–4) / 이미지 2장(5–8, 9–12) */
      + '<section class="pc-sec pc-k1 pc-duo" id="pc-s2" aria-labelledby="pc-t2"><div class="pc-row">' + tx(2, 'pc-t2') + slot('s3a', 2) + slot('s3b', 2) + '</div></section>'
      /* 04 · 05 — 같은 구조 두 칸(1–6, 7–12): 이미지 + 아래 텍스트 */
      + '<section class="pc-sec pc-k2 pc-pair" aria-label="' + esc(W[3].t) + ' / ' + esc(W[4].t) + '"><div class="pc-row">'
      + [3, 4].map(function (i) { return '<article class="pc-cell" id="pc-s' + i + '">' + slot('s' + (i + 1), i) + tx(i) + '</article>'; }).join('') + '</div></section>'
      /* 06 — 옆 배치를 좌우 반전: 이미지(1–8) / 텍스트(9–12) */
      + '<section class="pc-sec pc-k3 pc-side pc-flip" id="pc-s5" aria-labelledby="pc-t5"><div class="pc-row">' + tx(5, 'pc-t5') + slot('s6', 5) + '</div></section>';
  }
  /* V223 히어로 — 영상(기존 그대로) 위에 짧은 헤드라인만. 제품명·분류는 작게, 설명·수치는 아래 인트로로 이동 */
  function hero(P, media, eb) {
    return '<section class="px-top pc-hero" id="px-top" aria-labelledby="px-h1">' + media + '<div class="px-in pc-hin">'
      + '<p class="px-eb pc-rv"><span class="px-badge">PPF</span><span>' + esc(eb) + '</span></p>'
      + '<p class="pc-hn pc-rv" aria-hidden="true">' + esc(P.name) + '</p>'
      + '<h1 id="px-h1" class="pc-rv"><span class="pc-sr">' + esc(P.name) + ' — </span>' + esc(P.coat.headline || '') + '</h1></div></section>';
  }
  function init(root) {
    root.classList.add('pc-on');
    var lv = [].slice.call(root.querySelectorAll('.pc-im'));
    function live() { lv.forEach(function (f) { var r = f.getBoundingClientRect(), d = f.querySelector('[data-live]'); if (d) d.textContent = Math.round(r.width) + ' × ' + Math.round(r.height) + 'px'; }); }
    live(); addEventListener('resize', live); addEventListener('load', live);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;      /* 움직임 줄이기: 애니메이션 없이 바로 표시 */
    root.classList.add('pc-js');
    var pend = [].slice.call(root.querySelectorAll('.pc-rv')), tick = 0;
    function frame() {
      tick = 0; var lim = innerHeight * 0.9;
      pend = pend.filter(function (f) { if (f.getBoundingClientRect().top < lim) { f.classList.add('in'); return false; } return true; });
    }
    function req() { if (!tick) tick = requestAnimationFrame(frame); }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    frame();
    setTimeout(function () { pend.forEach(function (f) { f.classList.add('in'); }); pend = []; }, 3000);
  }
  return { html: html, hero: hero, init: init };
})();
