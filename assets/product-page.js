/* V67 제품 상세 공통 스크립트 — V67products-data.js 의 제품 데이터로 모든 제품 페이지를 같은 구조로 만듭니다.
   페이지는 <main id="main" class="px" data-product="제품-slug"> 만 있으면 됩니다. 서버·빌드 불필요. */
(function () {
  'use strict';
  /* 예외 처리: 데이터·DOM 문제로 만드는 중간에 오류가 나도 다른 스크립트와 페이지 이동은 계속 동작합니다.
     (페이지가 아무것도 못 그린 경우의 안내 화면은 각 제품 HTML 맨 아래 인라인 스크립트가 보여 줍니다) */
  try { build(); } catch (err) { window.MC_PX_ERROR = err; if (window.console) console.error('[MiracleCoat product page]', err); }
  function build() {
  var root = document.getElementById('main'); if (!root) return;
  var list = window.MC_PRODUCTS || [], C = window.MC_PRODUCT_COMMON || {};
  var idx = -1; list.forEach(function (p, i) { if (p.slug === root.getAttribute('data-product')) idx = i; });
  if (idx < 0) { root.innerHTML = '<p style="padding:160px 24px">Product data not found.</p>'; return; }
  var P = list[idx], gpf = P.type === 'GPF';
  /* 데이터가 비어 있어도 페이지가 중단되지 않게: 빠진 목록은 빈 목록으로 취급(없는 내용을 지어내지 않음) */
  P.specs = P.specs || []; P.whys = P.whys || []; P.crops = P.crops || []; P.catLabel = P.catLabel || ''; P.name = P.name || '';
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* V223: 두께 2종을 동일 크기로 나란히 (제품명 + 값) */
  function pairH(a, k) { return '<div class="px-pair' + (k === 'f' ? ' px-pair-f' : '') + '">' + a.map(function (x) { return k === 'f' ? '<div class="px-pi"><b>' + esc(x.v) + '</b><em>' + esc(x.name) + '</em></div>' : '<div class="px-pi"><em>' + esc(x.name) + '</em><b>' + esc(x.v) + '</b></div>'; }).join('') + '</div>'; }
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ph(l) { return '<span class="px-ph">[' + esc(l) + ' — to be provided]</span>'; }
  function txt(v, l) { return v ? esc(v) : ph(l); }
  var AR = '<svg viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
  var eb = P.catLabel + (P.tag ? ' · ' + P.tag : '');
  var s = P.specs;
  var h = '';
  /* Hero 배경: 기본은 모든 제품 공통 영상, P.heroAnim 이 있는 제품(Phantom)만 전용 애니메이션 사용 */
  var A = P.heroAnim, heroMedia = A
    ? '<div class="px-tm" aria-hidden="true"><picture><source media="(max-width: 760px)" srcset="' + A.posterM + '"><img class="px-tp" src="' + A.poster + '" alt=""></picture><video class="px-tv" id="pxTopVideo" muted loop playsinline preload="auto" poster="' + A.poster + '" tabindex="-1"><source src="' + A.webmM + '" type="video/webm" media="(max-width: 760px)"><source src="' + A.mp4M + '" type="video/mp4" media="(max-width: 760px)"><source src="' + A.webm + '" type="video/webm"><source src="' + A.mp4 + '" type="video/mp4"></video></div>'
    : '<div class="px-tm" aria-hidden="true"><img class="px-tp" src="media/product-hero-poster.jpg" alt=""><video class="px-tv" id="pxTopVideo" muted loop playsinline preload="auto" poster="media/product-hero-poster.jpg" tabindex="-1"><source src="media/product-hero-1280.mp4" type="video/mp4" media="(max-width: 760px)"><source src="media/product-hero-1920.mp4" type="video/mp4"><source src="media/product-hero-1280.webm" type="video/webm"></video></div>';

  if (P.heroVideo) heroMedia = '<div class="px-tm pe-vid" aria-hidden="true"><img class="px-tp" src="' + P.heroVideo.poster + '" alt=""><video class="px-tv" id="pxTopVideo" muted loop playsinline autoplay preload="auto" poster="' + P.heroVideo.poster + '" tabindex="-1"><source src="' + P.heroVideo.mp4 + '" type="video/mp4"></video></div>';   /* V322: Eternal 공식 히어로 영상(메인 화면과 같은 단일 자산) — 로딩 전·실패 시 포스터 */
  else if (P.noImages && window.PX_ETERNAL) heroMedia = '<div class="px-tm pe-hph">' + window.PX_ETERNAL.ph('Hero', '1920 \u00d7 1080 px', '16:9', 'full width \u00b7 mobile 1080 \u00d7 1350 px (4:5)') + '</div>';
  /* A. 최상단: Hero 이미지·오버레이·버튼 없이 제품명과 설명만 (헤더 아래에서 바로 시작) */
  h += '<section class="px-top" id="px-top" aria-labelledby="px-h1">' + heroMedia + '<div class="px-in"><p class="px-eb"><span class="px-badge' + (gpf ? ' gpf' : '') + '">' + (gpf ? 'GPF' : 'PPF') + '</span><span>' + esc(eb) + '</span></p>'
    + '<h1 id="px-h1">' + esc(P.name) + '</h1>' + (P.sub ? '<p class="px-sub">' + esc(P.sub) + '</p>' : '')
    + '<p class="px-state px-rv">' + txt(P.lede, 'Description') + '</p></div></section>';

  /* B. Key facts */
  h += '<section class="px-facts" id="px-facts" aria-label="Key facts"><div class="px-in"><div class="px-fg">'
    + s.map(function (f, i) { return '<div class="px-f px-rv" style="--d:' + (i * .08) + 's"><small>' + esc(f.l) + '</small>' + (f.pair ? pairH(f.pair, 'f') : (f.v ? '<strong>' + esc(f.v) + '</strong>' : '<strong class="px-ph">[TBC]</strong>') + (f.cap && P.eternal && window.PX_ETERNAL ? window.PX_ETERNAL.capBtn(P) : (f.n ? '<span>' + esc(f.n) + '</span>' : ''))) + '</div>'; }).join('')
    + (P.eternal && window.PX_ETERNAL ? window.PX_ETERNAL.capPop(P) : '') + '</div></div></section>';

  /* V115: Key facts(필름 설명)를 Hero 영상 영역 안으로 — 섹션 순서는 그대로, 위치만 Hero 하단 */
  (function () {
    var a = '</div></section><section class="px-facts" id="px-facts" aria-label="Key facts">', i = h.indexOf(a); if (i < 0) return;
    var j = h.indexOf('</div></div></section>', i); if (j < 0) return;
    h = h.slice(0, i) + '</div><div class="px-facts" id="px-facts" aria-label="Key facts">' + h.slice(i + a.length, j) + '</div></div></div></section>' + h.slice(j + '</div></div></section>'.length);
  })();

  /* V223: Miracle Clear 리뉴얼 — P.coat 가 있고 px-coat.js 를 불러온 페이지에서만 새 흐름(Hero 없음)으로 교체 */
  var NEW = !!(P.coat && window.PX_COAT); if (NEW) h = window.PX_COAT.hero(P, heroMedia, eb) + window.PX_COAT.html(P);   /* V223: Miracle Clear 은 히어로를 짧은 헤드라인으로 새로 구성, 기존 설명·Key facts 는 영상 아래 검정 인트로로 이동 */   /* V223: 기존 Hero(영상·문구·Key facts)는 그대로 두고 그 아래에 새 흐름을 이어 붙임 */
  /* V223: 숫자 스크롤 섹션 — Hero 바로 다음. P.numbers 가 있고 px-numbers.js 를 불러온 페이지에서만 */
  if (P.numbers && window.PX_NUMBERS) h += window.PX_NUMBERS.html(P);
  /* V223: 핵심 특징 카드(가로 스와이프) — P.feat 가 있고 px-feat.js 를 불러온 페이지에서만 */
  if (P.feat && window.PX_FEAT) h += window.PX_FEAT.html(P);

  /* C. Why 챕터 */
  /* C. Why — 좌: 제목 + 버튼 / 우: 구분선으로 나뉜 특징 목록 (레퍼런스 'Performance highlights' 구조) */
  /* V223: P.whyCarousel 이 있는 제품(Miracle Clear Satin)만 — 중앙 슬라이드 + 좌우 미리보기 + 번호 + 제목·설명·버튼 */
  if (!NEW && P.whyCarousel && !P.sixAcc) {
    var WC = P.whyCarousel, WN = WC.length;
    var wsl = function (x, i, cl) { return '<li class="px-wc-sl" role="group" aria-roledescription="slide" aria-label="' + ((i % WN) + 1) + ' of ' + WN + '"' + (cl ? ' aria-hidden="true"' : '') + ' data-i="' + (i % WN) + '">' + '<img src="' + esc(x.img) + '" alt="' + (cl ? '' : esc(x.alt)) + '" loading="lazy" decoding="async" draggable="false" style="object-position:' + esc(x.pos || '50% 50%') + '">' + '</li>'; };
    h += '<section class="px-light px-wc" aria-roledescription="carousel" aria-labelledby="px-why-h"><div class="px-in px-wc-hd px-rv"><p class="px-eb">' + esc(P.whyEyebrow) + '</p><h2 id="px-why-h">' + txt(P.whyTitle, 'Headline') + '</h2></div>'
      + '<div class="px-wc-vp" id="pxWc" tabindex="0" aria-label="' + esc(P.name) + ' highlights"><ul class="px-wc-tr" id="pxWcTr">'
      + [0, 1, 2].map(function (set) { return WC.map(function (x, i) { return wsl(x, set * WN + i, set !== 1); }).join(''); }).join('')
      + '</ul><button type="button" class="px-wc-ar" id="pxWcP" aria-label="Previous">' + AR.replace('<svg', '<svg style="transform:scaleX(-1)"') + '</button><button type="button" class="px-wc-ar r" id="pxWcN" aria-label="Next">' + AR + '</button>'
      + '<div class="px-wc-pill" role="group" aria-label="Slide controls"><button type="button" id="pxWcP2" aria-label="Previous">\u2039</button><span id="pxWcC" aria-live="polite">1/' + WN + '</span><button type="button" id="pxWcN2" aria-label="Next">\u203A</button></div></div>'
      + '<div class="px-in px-wc-cap"><div class="px-wc-tx" id="pxWcTx"><div class="px-wc-tt"><h3 id="pxWcT">' + esc(WC[0].t) + '</h3><p id="pxWcD">' + esc(WC[0].d) + '</p></div>'
      + '<a class="px-wc-cta" href="#px-det"><span>View specifications</span> ' + AR + '</a></div></div></section>';
  } else if (!NEW && P.sixAcc && window.PX_SIX) {
    /* V322: 별도 COLOR CAP SHEET 섹션 제거 — 정보는 Thickness 칸 안으로 통합 */
    h += window.PX_SIX.html(P);   /* V223: Miracle Clear 만 — Six reasons 가로 아코디언 */
  } else
  if (!NEW) h += '<section class="px-light px-ch" aria-labelledby="px-why-h"><div class="px-in px-ch-g">'
    + '<div class="px-ch-h px-rv"><p class="px-eb">' + esc(P.whyEyebrow) + '</p><h2 id="px-why-h">' + txt(P.whyTitle, 'Headline') + '</h2>'
    + '<a class="px-pill" href="#px-det">View full specifications <svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg></a>'
    /* V115: 좌측 비주얼 — 이 제품의 기존 차량 이미지(P.img, 위치 P.whyPos). 제품별 데이터에서만 읽으므로 다른 제품 이미지와 섞이지 않습니다. */
    + (P.img ? '<figure class="px-ch-v px-rv"><img src="' + esc(P.img) + '" alt="' + esc(P.name) + ' on a vehicle" loading="lazy" decoding="async" draggable="false" style="object-position:' + esc(P.whyPos || '50% 70%') + '"></figure>' : '')
    + '</div>'
    + '<ol class="px-ftl">' + P.whys.map(function (w, i) { return '<li class="px-ft px-rv"><div class="px-ftx"><b>0' + (i + 1) + '</b><h3>' + (w.t ? esc(w.t) : ph('Benefit title')) + '</h3><p>' + txt(w.d, 'Description') + '</p></div>'
      + '</li>'; }).join('')
    + '</ol></div></section>';

  /* See the difference */
  if (!NEW) h += '<section class="px-cmp-s' + (P.lightFlow ? ' px-light px-lt' : '') + '" aria-labelledby="px-cmp-h"><div class="px-in"><p class="px-eb">See the difference</p><h2 id="px-cmp-h" class="px-rv">' + esc(P.cmpTitle || C.compareTitle || '') + '</h2>' + (P.ppfCoverage && window.PX_PPF ? '' : '<p class="px-cs">' + (P.cmpDesc ? esc(P.cmpDesc) : 'Same car, same day. One side bare ' + (gpf ? 'glass' : 'paint') + ', the other with ' + esc(P.name) + '.') + '</p>')
    + (P.ppfCoverage && window.PX_PPF ? window.PX_PPF.html(P.ppfCap) : P.colorShift && window.PX_CSHIFT ? window.PX_CSHIFT.html(P.colorShift) : P.beforeAfter && window.PX_VBA ? window.PX_VBA.html() : P.finishPick && window.PX_FINISH ? window.PX_FINISH.html(P.finishPick) : P.cmpFrames ? '<div class="px-seq" id="pxSeq"><div class="px-seq-st" id="pxSeqSt" role="group" aria-label="Finish comparison: drag to compare ' + esc(P.cmpA || 'Without') + ' and With ' + esc(P.name) + '">' + (P.cmpFrames.shadow ? '<img class="px-seq-sh" src="' + esc(P.cmpFrames.shadow) + '" alt="" draggable="false" decoding="async">' : '') + '<canvas class="px-seq-cv" id="pxSeqCv" width="' + P.cmpFrames.w + '" height="' + P.cmpFrames.h + '" role="img" aria-label="' + esc(P.cmpFrames.alt) + '"></canvas>'
      + '<span class="px-seq-kn" id="pxSeqKn" role="slider" tabindex="0" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Comparison position"><svg viewBox="0 0 7 12" aria-hidden="true"><path d="M6 1L1 6l5 5"/></svg><svg viewBox="0 0 7 12" aria-hidden="true"><path d="M1 1l5 5-5 5"/></svg></span>'
      + '<div class="px-seq-op"><button type="button" class="px-tag px-seq-a" id="pxSeqA" data-to="0" aria-pressed="false">' + esc(P.cmpA || 'Without') + '</button><button type="button" class="px-tag px-seq-b" id="pxSeqB" data-to="100" aria-pressed="false">With ' + esc(P.name) + '</button></div></div></div>' : '<div class="px-cmp" id="pxCmp"><div class="px-cmp-a"><span class="px-tag">' + esc(P.cmpA || 'Without') + '</span>' + (P.noImages && window.PX_ETERNAL ? window.PX_ETERNAL.ph('Compare \u00b7 before', '2400 \u00d7 1350 px', '16:9', 'same size as the compare \u201cafter\u201d image') : '<span class="px-ph">[Before image \u2014 to be provided]</span>') + '</div><div class="px-cmp-b"><span class="px-tag">With ' + esc(P.name) + '</span>' + (P.noImages && window.PX_ETERNAL ? window.PX_ETERNAL.ph('Compare \u00b7 after', '2400 \u00d7 1350 px', '16:9', 'same size as the compare \u201cbefore\u201d image') : '<span class="px-ph">[After image \u2014 to be provided]</span>') + '</div><div class="px-hd" aria-hidden="true"></div>'
    + '<button type="button" class="px-knob" role="slider" aria-label="Compare without and with ' + esc(P.name) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50"><svg viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 5h16M4 2L1 5l3 3M14 2l3 3-3 3"/></svg></button></div>') + '</div></section>';

  if (P.eternal && window.PX_ETERNAL) h += window.PX_ETERNAL.cap(P);   /* V322: 기존 Warranty 강조 영역 → COLOR CAP SHEET 소개 (Warranty 정보는 핵심 정보 칸·Warranty 페이지에 그대로) */   /* V322: Unlimited warranty */
  /* E. Details · FAQ */
  h += '<section class="px-light px-det" id="px-det" aria-labelledby="px-det-h"><div class="px-in px-det-g"><div class="px-det-l"><p class="px-eb">At a glance</p><h2 id="px-det-h">The details.</h2></div><div>'
    + '<dl class="px-sp"><div class="px-sr"><dt>Category</dt><dd>' + esc(P.catLabel) + '<small>' + (gpf ? 'For glass' : 'For paint') + '</small></dd></div>'
    + s.map(function (f) { return '<div class="px-sr"><dt>' + esc(f.l) + '</dt><dd>' + (f.pair ? pairH(f.pair, 'd') : (f.v ? esc(f.v) : '<span class="px-ph">[TBC]</span>') + (f.n ? '<small>' + esc(f.n) + '</small>' : '')) + '</dd></div>'; }).join('') + (P.specsMore || []).map(function (f) { return '<div class="px-sr"><dt>' + esc(f.l) + '</dt><dd>' + esc(f.v) + (f.n ? '<small>' + esc(f.n) + '</small>' : '') + '</dd></div>'; }).join('') + '</dl>'
    + (P.noFaq ? '' : '<div class="px-faq"><h3>FAQ</h3><ul class="px-fl">' + (P.faq || C.faq || []).map(function (q, i) { if (P.faqA && !P.faqA[i]) return ''; return '<li class="px-fi" data-on="false"><button type="button" aria-expanded="false" aria-controls="px-f' + i + '"><span>' + esc(q) + '</span><i aria-hidden="true"></i></button><div class="px-fa" id="px-f' + i + '" role="region" aria-label="' + esc(q) + '"><div><p>' + (P.faqA && P.faqA[i] ? esc(P.faqA[i]) : ph('Answer')) + '</p></div></div></li>'; }).join('')
    + '</ul><a class="px-all" href="' + esc(C.faqAll || '#') + '">See all FAQs</a></div>') + '</div></div></section>';

  /* V322: Gallery — 각 제품 페이지의 맨 아래(Details·FAQ 다음, Footer 앞). 갤러리 내부 마크업/이미지/인터랙션은 그대로 */
  if (!NEW && !P.noGallery) h += '<section class="px-gal' + (P.lightFlow ? ' px-light px-lt' : '') + '" aria-label="Gallery"><div class="px-in px-gal-h"><p class="px-eb">Gallery</p><div class="px-gal-c"><span id="pxGc">01 / 0' + (P.gallery ? P.gallery.length : P.crops.length + (P.galleryAdd ? P.galleryAdd.length : 0)) + '</span><button type="button" class="px-arr" id="pxPrev" aria-label="Previous image">' + AR.replace('<svg', '<svg style="transform:scaleX(-1)"') + '</button><button type="button" class="px-arr" id="pxNext" aria-label="Next image">' + AR + '</button></div></div>'
    + '<div class="px-gal-t" id="pxTrack" tabindex="0" role="group" aria-label="' + esc(P.name) + ' gallery">'
    + (P.gallery ? P.gallery.map(function (src, i) { if (P.galleryPh && window.PX_ETERNAL) return '<figure class="px-gi sq"><div class="px-frame px-own">' + window.PX_ETERNAL.ph('Gallery 0' + (i + 1), '2000 \u00d7 2000 px', '1:1') + '<figcaption>0' + (i + 1) + '</figcaption></div></figure>'; return '<figure class="px-gi sq"><div class="px-frame px-own"><img src="' + src + '" alt="' + esc((P.galleryAlt && P.galleryAlt[i]) || (P.name + ' — gallery ' + (i + 1))) + '" width="2000" height="2000" loading="lazy" draggable="false"><figcaption>0' + (i + 1) + '</figcaption></div></figure>'; }) : P.crops.map(function (c, i) { return '<figure class="px-gi ' + c.s + '"><div class="px-frame" data-crop="' + [c.x, c.y, c.z].join(',') + '"><img src="' + P.img + '" alt="' + esc(P.name) + ' — detail ' + (i + 1) + '" width="1600" height="2000" loading="lazy" draggable="false"><figcaption>0' + (i + 1) + '</figcaption></div></figure>'; })).join('')
    + (!P.gallery && P.galleryAdd ? P.galleryAdd.map(function (src, i) { var n = P.crops.length + i + 1; return '<figure class="px-gi sq"><div class="px-frame px-own"><img src="' + src + '" alt="' + esc((P.galleryAddAlt && P.galleryAddAlt[i]) || (P.name + ' — gallery ' + n)) + '" width="2000" height="2000" loading="lazy" decoding="async" draggable="false"><figcaption>0' + n + '</figcaption></div></figure>'; }).join('') : '')
    + '</div></section>';

  root.innerHTML = h;
  if (P.numbers && window.PX_NUMBERS) window.PX_NUMBERS.init(root);
  if (P.feat && window.PX_FEAT) window.PX_FEAT.init(root);
  if (NEW) window.PX_COAT.init(root);
  if (P.sixAcc && window.PX_SIX) window.PX_SIX.init(root);   /* V223 */
  if (P.eternal && window.PX_ETERNAL) window.PX_ETERNAL.initCap(root); window.PX_ETERNAL.initCapBg(root);   /* V322: COLOR CAP SHEET 마이크로 인터랙션 */
  if (P.colorShift && window.PX_CSHIFT) window.PX_CSHIFT.init(root, P.colorShift);   /* V223: ColorShield 전용 컬러 변경 인터랙션 */
  if (P.beforeAfter && window.PX_VBA) window.PX_VBA.init(root);   /* V322: Vision 전용 BEFORE/AFTER 좌우 슬라이더(기존 프레임 슬라이더를 대체) */
  if (P.finishPick && window.PX_FINISH) window.PX_FINISH.init(root, P.finishPick);   /* V223: Phantom 전용 SATIN/GLOSS */
  if (P.ppfCoverage && window.PX_PPF) window.PX_PPF.init(root, P.ppfCap);   /* V223: Coat 전용 PPF Coverage 인터랙션 */

  /* 사진 안의 한 부분을 프레임 가운데로 가져오는 확대(사진 내용만 사용) */
  function place(img, frame, x, y, z) {
    var fw = frame.clientWidth, fh = frame.clientHeight; if (!fw || !fh) return;
    var base = Math.max(fw / 1600, fh / 2000), iw = 1600 * base, ih = 2000 * base;
    img.style.width = iw + 'px'; img.style.height = ih + 'px';
    var l = Math.min(0, Math.max(fw - iw * z, fw / 2 - iw * z * x)), t = Math.min(0, Math.max(fh - ih * z, fh / 2 - ih * z * y));
    img.style.transform = 'translate3d(' + l + 'px,' + t + 'px,0) scale(' + z + ')';
  }
  function layout() {
    [].slice.call(root.querySelectorAll('[data-crop]')).forEach(function (f) { var c = f.getAttribute('data-crop').split(',').map(Number); place(f.querySelector('img'), f, c[0], c[1], c[2]); });
  }
  layout();
  addEventListener('resize', layout);
  [].slice.call(root.querySelectorAll('img')).forEach(function (im) { im.addEventListener('load', layout); });

  /* 스크롤 등장 */
  var rvs = [].slice.call(root.querySelectorAll('.px-rv'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (n) { io.observe(n); });
  } else rvs.forEach(function (n) { n.classList.add('in'); });

  /* V223: Why 캐러셀 — 무한 반복 · 화살표/번호/키보드/드래그·스와이프 · 텍스트 전환 */
  (function () {
    var vp = document.getElementById('pxWc'); if (!vp || P.sixAcc) return;
    var tr = document.getElementById('pxWcTr'), sl = [].slice.call(tr.children), n = P.whyCarousel.length, idx = n, busy = false, mv = false;
    var cE = document.getElementById('pxWcC'), tE = document.getElementById('pxWcT'), dE = document.getElementById('pxWcD'), xE = document.getElementById('pxWcTx');
    function pos(anim) { var w = sl[0].offsetWidth, g = parseFloat(getComputedStyle(tr).columnGap) || 0; tr.style.transition = anim && !reduce ? '' : 'none'; tr.style.transform = 'translate3d(' + ((vp.clientWidth - w) / 2 - idx * (w + g)) + 'px,0,0)'; sl.forEach(function (e, i) { e.classList.toggle('on', i === idx); }); }
    function txt2() { var d = P.whyCarousel[idx % n]; tE.textContent = d.t; dE.textContent = d.d; cE.textContent = (idx % n + 1) + '/' + n; }
    function go(k) {
      if (busy) return; busy = true; idx += k; pos(true);
      if (reduce) { txt2(); fin(); return; }
      xE.classList.add('swap'); setTimeout(function () { txt2(); xE.classList.remove('swap'); }, 220);
      setTimeout(fin, 720);
    }
    function fin() { if (idx < n) idx += n; else if (idx >= 2 * n) idx -= n; pos(false); busy = false; }
    ['pxWcP', 'pxWcP2'].forEach(function (i) { document.getElementById(i).addEventListener('click', function () { go(-1); }); });
    ['pxWcN', 'pxWcN2'].forEach(function (i) { document.getElementById(i).addEventListener('click', function () { go(1); }); });
    sl.forEach(function (e, i) { e.addEventListener('click', function () { if (!mv && i !== idx) go(i > idx ? 1 : -1); }); });
    vp.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } else if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } });
    var sx = null, sy = 0, dx = 0, w0 = 0;
    vp.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; sx = e.clientX; sy = e.clientY; dx = 0; mv = false; });
    vp.addEventListener('pointermove', function (e) { if (sx === null) return; dx = e.clientX - sx; if (Math.abs(dx) > 8) mv = true; });
    function up() { if (sx === null) return; var d = dx; sx = null; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); setTimeout(function () { mv = false; }, 0); }
    vp.addEventListener('pointerup', up); vp.addEventListener('pointercancel', function () { sx = null; });
    var rt = 0; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { pos(false); }, 80); });
    pos(false); addEventListener('load', function () { pos(false); });
  })();

  /* 갤러리: 화살표 · 드래그 · 번호 */
  var tr = document.getElementById('pxTrack'), gc = document.getElementById('pxGc'), pv = document.getElementById('pxPrev'), nx = document.getElementById('pxNext'), items = tr ? [].slice.call(tr.children) : [];
  if (tr) {
  function gi() { var c = tr.scrollLeft + tr.clientWidth / 2, b = 0, bd = 1e9; items.forEach(function (it, k) { var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - c); if (d < bd) { bd = d; b = k; } }); return b; }
  function gsync() { var k = gi(); gc.textContent = '0' + (k + 1) + ' / 0' + items.length; pv.disabled = tr.scrollLeft < 4; nx.disabled = tr.scrollLeft + tr.clientWidth > tr.scrollWidth - 4; }
  function gto(k) { k = Math.max(0, Math.min(items.length - 1, k)); tr.scrollTo({ left: items[k].offsetLeft - (tr.clientWidth - items[k].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); }
  pv.addEventListener('click', function () { gto(gi() - 1); }); nx.addEventListener('click', function () { gto(gi() + 1); });
  tr.addEventListener('scroll', function () { requestAnimationFrame(gsync); }, { passive: true }); gsync();
  var dn = false, sx = 0, sl = 0;
  tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; dn = true; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add('drag'); });
  addEventListener('pointermove', function (e) { if (dn) tr.scrollLeft = sl - (e.clientX - sx); });
  addEventListener('pointerup', function () { if (dn) { dn = false; tr.classList.remove('drag'); } });
  tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); gto(gi() + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); gto(gi() - 1); } });

  }
  /* 비교 슬라이더 */
  var cmp = document.getElementById('pxCmp'), kn = cmp ? cmp.querySelector('.px-knob') : null, drag = false, swept = false;
  if (cmp) {
  function setX(v) { v = Math.max(0, Math.min(100, v)); cmp.style.setProperty('--x', v + '%'); kn.setAttribute('aria-valuenow', Math.round(v)); }
  function fx(e) { var r = cmp.getBoundingClientRect(); setX((e.clientX - r.left) / r.width * 100); }
  cmp.addEventListener('pointerdown', function (e) { drag = true; swept = true; cmp.setPointerCapture(e.pointerId); fx(e); });
  cmp.addEventListener('pointermove', function (e) { if (drag) fx(e); });
  ['pointerup', 'pointercancel'].forEach(function (n) { cmp.addEventListener(n, function () { drag = false; }); });
  kn.addEventListener('keydown', function (e) { var v = +kn.getAttribute('aria-valuenow'), d = e.key === 'ArrowLeft' ? -5 : e.key === 'ArrowRight' ? 5 : e.key === 'Home' ? -100 : e.key === 'End' ? 100 : 0; if (d) { e.preventDefault(); swept = true; setX(v + d); } });
  if ('IntersectionObserver' in window && !reduce) {
    var co = new IntersectionObserver(function (en) { if (!en[0].isIntersecting) return; co.disconnect(); var t0 = performance.now(); (function f(now) { if (swept) return; var t = Math.min(1, (now - t0) / 1800); setX(50 + 30 * Math.sin(t * Math.PI)); if (t < 1) requestAnimationFrame(f); })(t0); }, { threshold: .5 }); co.observe(cmp);
  }
  setX(50);
  }

  /* V223: Miracle Clear Satin — 메인 'Find Your Finish'(G-Class)와 같은 조작 방식의 프레임 비교.
     드래그 위치 → 프레임(가로 와이프) 로 변환. 마우스는 어디서든 끌기, 터치는 세로 스크롤 유지 + 가로로 끌거나 손잡이 근처를 잡을 때만 동작.
     보간(.24)·키보드(±4 / ±12 / Home / End)·처음 한 번 살짝 움직이는 안내·움직임 줄이기 설정 처리는 메인과 동일. */
  var sq = document.getElementById('pxSeq');
  if (sq && P.cmpFrames) {
    (function () {
      var F = P.cmpFrames, N = F.n, EX = F.edge, st = document.getElementById('pxSeqSt'), cv = document.getElementById('pxSeqCv'), cx = cv.getContext('2d'), kn = document.getElementById('pxSeqKn'), oA = document.getElementById('pxSeqA'), oB = document.getElementById('pxSeqB');
      var mq = matchMedia('(prefers-reduced-motion: reduce)'), cur = 50, tgt = 50, raf = 0, drag = false, touched = false, start = null, imgs = [], ok = [], started = false, fiNow = 0;
      function src(i) { var n = String(i + 1); while (n.length < 3) n = '0' + n; return F.dir + n + F.ext; }
      function load(i) { if (i < 0 || i >= N || imgs[i]) return; var im = new Image(); im.decoding = 'async'; im.onload = function () { ok[i] = true; draw(fiNow); }; im.src = src(i); imgs[i] = im; }
      function loadAll() { if (started) return; started = true; var order = [], i; for (i = 0; i < N; i += 8) order.push(i); order.push(N - 1); for (i = 0; i < N; i++) order.push(i); var q = 0; (function step() { for (var k = 0; k < 4 && q < order.length; k++, q++) load(order[q]); if (q < order.length) setTimeout(step, 60); })(); }
      function nearest(i) { for (var d = 0; d < N; d++) { if (ok[i - d]) return i - d; if (ok[i + d]) return i + d; } return -1; }
      function draw(fi) {
        var a = Math.floor(fi), b = Math.min(N - 1, a + 1), t = fi - a, ia = nearest(a); if (ia < 0) return;
        /* V223: 차량 알파는 모든 프레임이 동일 — 'lighter'(사전곱 알파 합)로 섞어 가장자리가 전환 중 진해지지 않게 함. 그림자는 별도 고정 이미지(.px-seq-sh) */
        cx.clearRect(0, 0, cv.width, cv.height); cx.globalCompositeOperation = 'lighter';
        var ib = t > 0.001 ? nearest(b) : -1;
        if (ib >= 0 && ib !== ia) { cx.globalAlpha = 1 - t; cx.drawImage(imgs[ia], 0, 0, cv.width, cv.height); cx.globalAlpha = t; cx.drawImage(imgs[ib], 0, 0, cv.width, cv.height); }
        else { cx.globalAlpha = 1; cx.drawImage(imgs[ia], 0, 0, cv.width, cv.height); }
        cx.globalAlpha = 1; cx.globalCompositeOperation = 'source-over';
      }
      /* 위치(0~100%) → 프레임(실수). 프레임에 박혀 있는 와이프 경계선의 가로 위치(F.edge)를 거꾸로 찾아 손잡이가 경계선 위에 놓이게 함 */
      function frameAt(v) {
        var x = v / 100; if (x <= EX[0]) return 0; if (x >= EX[N - 1]) return N - 1;
        var lo = 0, hi = N - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (EX[m] <= x) lo = m; else hi = m; }
        var d = EX[hi] - EX[lo]; return lo + (d > 0 ? (x - EX[lo]) / d : 0);
      }
      function edgeAt(fi) { var a = Math.floor(fi), b = Math.min(N - 1, a + 1); return EX[a] + (EX[b] - EX[a]) * (fi - a); }
      var paint = function (v) {
        var fi = frameAt(v); fiNow = fi; draw(fi);
        st.style.setProperty('--px', (edgeAt(fi) * 100).toFixed(2) + '%'); st.style.setProperty('--py', (F.ey * 100).toFixed(2) + '%');
        kn.setAttribute('aria-valuenow', Math.round(v));
        kn.setAttribute('aria-valuetext', v < 3 ? (P.cmpA || 'Without') : v > 97 ? 'With ' + P.name : Math.round(v) + '% toward With ' + P.name);
        var ga = v < 49.5, gb = v > 50.5; oA.classList.toggle('is-on', ga); oB.classList.toggle('is-on', gb); oA.setAttribute('aria-pressed', ga); oB.setAttribute('aria-pressed', gb);
      };
      var tick = function () { cur += (tgt - cur) * (mq.matches ? 1 : .24); if (Math.abs(tgt - cur) < .04) cur = tgt; paint(cur); raf = cur === tgt ? 0 : requestAnimationFrame(tick); };
      var go = function (v) { tgt = Math.max(0, Math.min(100, v)); if (!raf) raf = requestAnimationFrame(tick); };
      var pct = function (e) { var r = st.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
      var near = function (e) { var r = kn.getBoundingClientRect(); return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 48; };
      var stop = function (e) { if (!drag && !start) return; drag = false; start = null; st.classList.remove('is-drag'); try { st.releasePointerCapture(e.pointerId); } catch (_) {} };
      st.addEventListener('pointerdown', function (e) {
        if (e.button > 0 || (e.target.closest && e.target.closest('.px-seq-op'))) return; touched = true; loadAll();
        if (e.pointerType === 'mouse' || near(e)) { drag = true; st.classList.add('is-drag'); try { st.setPointerCapture(e.pointerId); } catch (_) {} go(pct(e)); }
        else start = { x: e.clientX, y: e.clientY, id: e.pointerId };
      });
      st.addEventListener('pointermove', function (e) {
        if (drag) { go(pct(e)); return; }
        if (start && Math.abs(e.clientX - start.x) > 7 && Math.abs(e.clientX - start.x) > Math.abs(e.clientY - start.y)) { drag = true; start = null; st.classList.add('is-drag'); try { st.setPointerCapture(e.pointerId); } catch (_) {} go(pct(e)); }
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { st.addEventListener(n, stop); });
      [oA, oB].forEach(function (b) { b.addEventListener('click', function () { touched = true; loadAll(); go(+b.getAttribute('data-to')); }); });
      kn.addEventListener('keydown', function (e) {
        var k = { ArrowLeft: -4, ArrowDown: -4, ArrowRight: 4, ArrowUp: 4, PageDown: -12, PageUp: 12 }[e.key];
        if (k) { e.preventDefault(); touched = true; loadAll(); go(tgt + k); }
        else if (e.key === 'Home') { e.preventDefault(); touched = true; loadAll(); go(0); }
        else if (e.key === 'End') { e.preventDefault(); touched = true; loadAll(); go(100); }
      });
      load(0); load(Math.round(frameAt(50))); load(N - 1);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { loadAll(); ob.disconnect(); } }, { rootMargin: '600px 0px' }).observe(st);
        if (!mq.matches) { var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting) return; io.disconnect(); setTimeout(function () { if (!touched) go(36); }, 500); setTimeout(function () { if (!touched) go(50); }, 1500); }, { threshold: .5 }); io.observe(st); }
      } else loadAll();
      paint(50);
    })();
  }

  /* FAQ */
  [].slice.call(root.querySelectorAll('.px-fi')).forEach(function (n) { n.querySelector('button').addEventListener('click', function () { var on = n.getAttribute('data-on') !== 'true'; n.setAttribute('data-on', on); this.setAttribute('aria-expanded', on); }); });

  }
})();

/* V115: 최상단 Hero 배경 영상 — 자동재생·반복·음소거, 동작 줄이기/데이터 절약 시 포스터만 */
(function () {
  function init() {
    var v = document.getElementById('pxTopVideo'); if (!v) return;
    var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, sd = navigator.connection && navigator.connection.saveData;
    if (rm || sd) { v.pause(); return; }
    v.muted = true; v.addEventListener('playing', function () { v.classList.add('on'); });
    function go() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    go(); document.addEventListener('visibilitychange', function () { if (!document.hidden) go(); });
    ['touchstart', 'click'].forEach(function (e) { document.addEventListener(e, function () { if (v.paused) go(); }, { once: true, passive: true }); });
  }
  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
})();
