/* ═════ Scroll cue (V322) — 메인 페이지 전용, 두 곳에만 표시 ═════
 * ① Porsche 차량 회전 인터랙션이 모두 끝난 직후  ② SEMA 섹션 도입부.
 * · 그 외 모든 페이지/구간에서는 표시하지 않습니다(다른 페이지의 HTML 에서는 이 스크립트 자체를 제거).
 * · 작은 chevron 하나(배경·테두리·문구 없음), 아주 미세한 상하 움직임(움직임 줄이기면 정지). 클릭하면 한 화면 아래로 부드럽게 이동하고,
 *   스크롤이 그 구간을 벗어나면 사라집니다. 쿠키 배너·모바일 메뉴가 열려 있거나 글자·버튼과 겹치는 위치는 피합니다.
 * · 끄려면 <html data-no-scroll-cue>. */
(function () {
  'use strict';
  if (window.__scrollCue || document.documentElement.hasAttribute('data-no-scroll-cue')) return;
  if (!document.getElementById('scene') || !document.getElementById('sema')) return;   /* 메인 페이지에서만 */
  var de = document.documentElement, mqR = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  var css = '.sc-cue{position:fixed;z-index:40;bottom:clamp(14px,2.6vh,28px);left:50%;width:44px;height:44px;margin:0 0 0 -22px;padding:0;border:0;background:none;color:rgba(255,255,255,.82);cursor:pointer;display:grid;place-items:center;opacity:0;visibility:hidden;transition:opacity .45s ease,visibility .45s;-webkit-tap-highlight-color:transparent}' +
    '.sc-cue.on{opacity:1;visibility:visible}' +
    '.sc-cue svg{display:block;width:20px;height:12px;fill:none;stroke:currentColor;stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 6px rgba(0,0,0,.45))}' +
    '.sc-cue:hover{color:#fff}.sc-cue:focus-visible{outline:1px solid rgba(255,255,255,.7);outline-offset:-6px}' +
    '@media (prefers-reduced-motion:no-preference){.sc-cue svg{animation:sc-bob 2.4s ease-in-out infinite}@keyframes sc-bob{0%,100%{transform:translateY(-2px)}50%{transform:translateY(3px)}}}';
  var st = document.createElement('style'); st.id = 'sc-cue-css'; st.textContent = css; document.head.appendChild(st);
  var b = document.createElement('button'); b.type = 'button'; b.className = 'sc-cue'; b.hidden = false;
  b.innerHTML = '<svg viewBox="0 0 20 12" aria-hidden="true"><path d="M2 2l8 8 8-8"/></svg>';
  function lang() { return window.I18N && I18N.lang === 'ko' ? 'ko' : (de.lang === 'ko' ? 'ko' : 'en'); }
  function label() { b.setAttribute('aria-label', lang() === 'ko' ? '아래로 스크롤' : 'Scroll down'); }
  label(); addEventListener('i18n:change', label);

  var spot = 'c', placed = false;
  function vh() { return window.innerHeight || de.clientHeight; }
  function vw() { return de.clientWidth || window.innerWidth; }
  function docH() { return Math.max(document.body.scrollHeight, de.scrollHeight); }
  function bannerOn() { var c = document.getElementById('mcCb'); return !!(c && !c.hidden && getComputedStyle(c).display !== 'none' && c.getBoundingClientRect().height > 0); }
  function headerH() { var h = document.querySelector('.hdr, header'); if (!h) return 0; var s = getComputedStyle(h); return (s.position === 'fixed' || s.position === 'sticky') ? Math.round(h.getBoundingClientRect().height) : 0; }
  function canScroll() { return docH() - vh() > 80; }
  function atTop() {   /* 표시 구간: ① 차량 회전이 끝난 직후(+0.3화면)  ② SEMA 섹션 도입부 */
    var sy = window.pageYOffset || de.scrollTop, H = vh(), sc = document.getElementById('scene'), rp = document.querySelector('.rprobe');
    if (sc && rp) { var t = sc.getBoundingClientRect().top + sy + rp.offsetHeight; if (sy >= t - 24 && sy <= t + H * .3) return true; }
    var m = document.getElementById('sema'); if (m) { var r = m.getBoundingClientRect(); if (r.top <= H * .25 && r.top >= -H * .3) return true; }
    return false;
  }
  function nearBottom() { return (window.pageYOffset || de.scrollTop) + vh() >= docH() - 60; }

  /* 겹침 검사: 화면 하단 띠 안의 글자·링크·버튼·입력·배경 있는 카드 */
  function blockers() {
    var H = vh(), W = vw(), band = H - 260, out = [];
    var all = document.body.querySelectorAll('a,button,input,h1,h2,h3,h4,p,li,span,small,label,div,img');
    for (var i = 0; i < all.length; i++) {
      var e = all[i]; if (e === b || b.contains(e)) continue;
      var r = e.getBoundingClientRect(); if (r.width < 4 || r.height < 4 || r.bottom < band || r.top > H || r.right < 0 || r.left > W) continue;
      if (r.width > W * .9 && r.height > 60) continue;                       // 전체 폭 배경(히어로·배너 띠)
      var s = getComputedStyle(e); if (s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) < .15) continue;
      var tag = e.tagName, has = false;
      if (tag === 'A' || tag === 'BUTTON' || tag === 'INPUT') has = true;
      else if (tag === 'IMG') has = r.width < W * .6;
      else { for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) { has = true; break; } }
      if (!has && tag === 'DIV') { var bg = s.backgroundColor, m = /rgba?\(([^)]+)\)/.exec(bg); if (m) { var p = m[1].split(','); var a = p.length > 3 ? parseFloat(p[3]) : 1; if (a > .3 && r.width < W * .9) has = true; } }
      if (has) out.push(r);
    }
    var fixed = document.querySelectorAll('.mc-cb,#dpToast'); for (var k = 0; k < fixed.length; k++) { var q = fixed[k].getBoundingClientRect(); if (q.height > 0) out.push(q); }
    return out;
  }
  function hit(box, list) { for (var i = 0; i < list.length; i++) { var r = list[i]; if (box.left < r.right + 6 && box.right > r.left - 6 && box.top < r.bottom + 6 && box.bottom > r.top - 6) return true; } return false; }
  function place() {
    var H = vh(), W = vw(), size = 44, bot0 = Math.min(28, Math.max(14, H * .026)), list = blockers();
    var gut = Math.max(20, Math.min(72, W * .042)), cands = { c: W / 2 - size / 2, r: W - gut - size, l: gut };
    var order = ['c', 'r', 'l'], pick = null, pb = bot0;
    /* 가장 아래(기본 위치)에서 시작해, 겹치면 가로 위치를 바꾸고 그래도 겹치면 한 칸(16px)씩 위로 올려 처음으로 비어 있는 자리에 둡니다 */
    for (var up = 0; up <= 260 && !pick; up += 16) {
      var bot = bot0 + up, top = H - bot - size;
      for (var i = 0; i < order.length; i++) { var x = cands[order[i]], box = { left: x + 12, right: x + 32, top: top + 16, bottom: top + 28 }; if (!hit(box, list)) { pick = order[i]; pb = bot; break; } }
    }
    if (!pick) return false;
    b.style.bottom = pb + 'px';
    b.style.left = pick === 'c' ? '50%' : (cands[pick] + 'px'); b.style.marginLeft = pick === 'c' ? '-22px' : '0'; spot = pick; placed = true;
    return true;
  }
  var tick = 0;
  function update() {
    tick = 0;
    var show = atTop() && canScroll() && !nearBottom() && !bannerOn() && !document.querySelector('.mnav.on, .mnav.open, body.menu-open, html.menu-open') && place();
    b.classList.toggle('on', !!show); b.tabIndex = show ? 0 : -1; b.setAttribute('aria-hidden', show ? 'false' : 'true');
  }
  function req() { if (!tick) tick = setTimeout(update, 60); }

  /* 한 화면 아래로 */
  function target() { return (window.pageYOffset || de.scrollTop) + Math.round(vh() * .85) + headerH(); }
  b.addEventListener('click', function () {
    var y = Math.max(0, target() - headerH()), reduce = mqR && mqR.matches;
    try { window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); }
  });

  function init() {
    document.body.appendChild(b);
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); addEventListener('load', req); addEventListener('i18n:change', req);
    document.addEventListener('click', function () { setTimeout(req, 120); }, true);
    var cb = document.getElementById('mcCb'); if (cb && window.MutationObserver) new MutationObserver(req).observe(cb, { attributes: true });
    [300, 900, 1800, 3200].forEach(function (t) { setTimeout(req, t); });   // 히어로 등장 연출이 끝난 뒤 다시 검사
    update();
  }
  window.__scrollCue = { update: update, target: target };
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
