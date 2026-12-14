/* V223 Miracle Clear — "Six reasons it is our signature film" 가로 아코디언 (참고 영상 기준).
   · 제목·설명·강조 문구는 제품 데이터(whyEyebrow · whyTitle · whys)를 그대로 읽습니다 — 문구를 새로 쓰지 않습니다.
   · 미디어 자리(.sx-am)는 비어 있습니다. 실제 파일이 생기면 제품 데이터에 P.sixMedia = [ {src:'media/…', type:'image'|'video', alt:'…', pos:'50% 50%', poster:'…'}, … ](카드 순서) 를 넣으면 자리에 가득 차게 들어갑니다. */
window.PX_SIX = (function () {
  'use strict';
  function esc(s) { return (s == null ? '' : String(s)).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var TINT = ['rgba(176,128,128,.16)', 'rgba(150,150,150,.14)', 'rgba(120,138,176,.15)', 'rgba(128,160,136,.13)', 'rgba(150,132,176,.14)', 'rgba(176,150,120,.14)'];
  var AR = '<svg width="18" height="10" viewBox="0 0 18 10" fill="none" stroke="currentColor" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4"/></svg>';
  function html(P) {
    var W = P.whys || [], M = P.sixMedia || [];
    if (P.sixBlank) { W = [1, 2, 3, 4, 5, 6].map(function () { return { t: '', d: '' }; }); }   /* V224: 제품별 문구는 공란(카드 6개·번호·자리만 Coat 와 동일) */
    var nm = !P.sixBlank && !P.noImages && !M.some(function (m) { return m && m.src; });   /* V223: 미디어가 하나도 없으면 높이를 줄임 */
    return '<section class="sx' + (nm ? ' sx-nm' : '') + (P.sixBlank ? ' sx-bl' : '') + '" aria-labelledby="px-why-h"><div class="sx-hd"><p class="px-eb sx-rv">' + esc(P.sixBlank ? '' : P.whyEyebrow) + '</p>'
      + '<h2 id="px-why-h" class="sx-rv">' + esc(P.sixBlank ? '' : P.whyTitle) + '</h2>'
      + '<a class="px-pill sx-rv" href="#px-det">View full specifications ' + AR + '</a></div>'
      + '<ol class="sx-ac">' + W.map(function (w, i) {
        var on = i === 0, m = M[i], md = '';
        var mob = window.matchMedia && matchMedia('(max-width: 760px)').matches;   /* V230: 모바일용 파일(srcM·posterM)이 있으면 사용 — 없는 제품은 기존과 동일 */
        if (m && m.src) md = m.type === 'video'
          ? '<video src="' + esc(mob && m.srcM ? m.srcM : m.src) + '"' + (m.poster ? ' poster="' + esc(mob && m.posterM ? m.posterM : m.poster) + '"' : '') + ' muted loop playsinline preload="auto" disablepictureinpicture tabindex="-1" aria-hidden="true"' + (m.pos ? ' style="object-position:' + esc(m.pos) + '"' : '') + '></video>'
          : '<img src="' + esc(m.src) + '" alt="' + esc(m.alt || '') + '" loading="lazy" decoding="async" draggable="false"' + (m.pos ? ' style="object-position:' + esc(m.pos) + '"' : '') + '>';
        return '<li class="sx-c sx-rc' + (on ? ' is-act' : '') + '" data-i="' + i + '" style="--d:' + (i * 0.08).toFixed(2) + 's;--tn:' + TINT[i % TINT.length] + '">'
          + '<h3 class="sx-ch"><button type="button" class="sx-cb" id="sx-t' + i + '" aria-expanded="' + (on ? 'true' : 'false') + '" aria-controls="sx-p' + i + '">'
          + '<span class="sx-cn" aria-hidden="true">0' + (i + 1) + '</span><span class="sx-ct">' + esc(w.t) + '</span><span class="sx-cx" aria-hidden="true"></span></button></h3>'
          + '<div class="sx-cp" id="sx-p' + i + '" role="region" aria-labelledby="sx-t' + i + '">'
          + '<div class="sx-am' + (md ? ' has' : '') + '" data-slot="why-0' + (i + 1) + '">' + (md || (P.noImages && !M.some(function (m) { return m && m.src; }) && window.PX_ETERNAL ? window.PX_ETERNAL.ph('0' + (i + 1) + ' \u00b7 ' + w.t, '1600 \u00d7 1600 px', '1:1', 'mobile 1080 \u00d7 1350 px (4:5)') : '')) + '</div>'
          + '<div class="sx-in"><span class="sx-ct2" aria-hidden="true">' + esc(w.t) + '</span><p class="sx-cd">' + esc(w.d) + '</p></div></div></li>';
      }).join('') + '</ol></section>';
  }
  function init(root) {
    var sec = root.querySelector('.sx'), ac = sec && sec.querySelector('.sx-ac'); if (!ac) return;
    var cs = [].slice.call(ac.children), bt = cs.map(function (c) { return c.querySelector('.sx-cb'); }), cur = 0, ti = 0, tl = 0, tg = 0;
    var hov = matchMedia('(hover: hover) and (pointer: fine)'), col = matchMedia('(max-width: 820px)'), rm = matchMedia('(prefers-reduced-motion: reduce)');
    var vids = [].slice.call(ac.querySelectorAll('video')), rmv = matchMedia('(prefers-reduced-motion: reduce)');
    vids.forEach(function (v) { v.muted = true; });
    function playAct() {                                                  /* 펼친 카드의 영상만 재생, 나머지는 멈춤(처음부터 다시) */
      vids.forEach(function (v) {
        var on = v.closest('.sx-c').classList.contains('is-act');
        if (on && !rmv.matches) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else if (!on) { v.pause(); try { v.currentTime = 0; } catch (e) {} }
      });
    }
    function set(i) {
      cur = i;
      cs.forEach(function (c, k) { var on = k === i; c.classList.toggle('is-act', on); bt[k].setAttribute('aria-expanded', on ? 'true' : 'false'); });
      playAct();
    }
    function seeIt(i) {                                                   /* 세로 목록(모바일): 펼친 뒤 카드 위쪽이 가려지면 부드럽게 맞춤 */
      if (!col.matches) return; clearTimeout(tg);
      tg = setTimeout(function () {
        var r = cs[i].getBoundingClientRect(), hh = (document.querySelector('.hdr') || {}).offsetHeight || 68;
        if (r.top < hh + 8 || r.bottom > innerHeight) scrollBy({ top: r.top - hh - 12, behavior: rm.matches ? 'auto' : 'smooth' });
      }, 800);
    }
    /* V236: 마우스를 올려도 전환하지 않음 · 약 4.5초마다 다음 항목으로 자동 전환(Fade) · 올려두거나 키보드 포커스가 있으면 일시정지 · 클릭/탭하면 그 항목 선택 */
    var GAP = 4500, TOUCH_GAP = 9000, at = 0, inside = false, vis = true, started = false;
    function kbd() { try { return !!ac.querySelector(':focus-visible'); } catch (e) { return false; } }
    function stop() { clearTimeout(at); at = 0; }
    function sched(ms) {
      stop();
      if (rm.matches || !started || inside || !vis || document.hidden || kbd()) return;
      at = setTimeout(function () { at = 0; set((cur + 1) % cs.length); sched(GAP); }, ms || GAP);
    }
    cs.forEach(function (c, i) {
      c.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { inside = true; stop(); } });
      bt[i].addEventListener('click', function (e) {
        set(i); seeIt(i);
        sched(e.pointerType === 'touch' ? TOUCH_GAP : GAP);   /* 터치: 선택한 항목을 조금 더 오래 보여 줌 */
      });
      bt[i].addEventListener('focus', function () { stop(); });
      bt[i].addEventListener('blur', function () { setTimeout(function () { sched(GAP); }, 0); });
      bt[i].addEventListener('keydown', function (e) {
        var k = e.key, n = cs.length, j = -1;
        if (k === 'ArrowRight' || k === 'ArrowDown') j = (i + 1) % n; else if (k === 'ArrowLeft' || k === 'ArrowUp') j = (i - 1 + n) % n;
        else if (k === 'Home') j = 0; else if (k === 'End') j = n - 1;
        if (j < 0) return; e.preventDefault(); bt[j].focus(); set(j);
      });
    });
    ac.addEventListener('pointerleave', function (e) {                    /* 영역을 벗어나면 현재 항목부터 자동 전환 다시 시작 */
      if (e.pointerType !== 'mouse') return;
      inside = false; sched(GAP);
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else sched(GAP); });   /* 탭이 가려지면 멈춤 */
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { vis = en[0].isIntersecting; if (vis) sched(GAP); else stop(); }, { threshold: 0.35 }).observe(ac);
    if (rm.matches) return;                                               /* 움직임 줄이기: 애니메이션 없이 첫 카드 펼친 상태로 바로 표시 */
    sec.classList.add('sx-js');
    var pend = [].slice.call(sec.querySelectorAll('.sx-rv,.sx-rc')), tick = 0;
    cs.forEach(function (c, k) { c.classList.remove('is-act'); bt[k].setAttribute('aria-expanded', 'false'); });   /* 처음엔 모두 같은 폭으로 접힘 → 화면에 들어오면 카드가 차례로 올라오고 첫 카드가 펼쳐짐 */
    var opened = false;
    function open() { if (opened) return; opened = true; set(0); started = true; sched(GAP); }
    function frame() {
      tick = 0; var lim = innerHeight * 0.88;
      pend = pend.filter(function (f) { if (f.getBoundingClientRect().top < lim) { f.classList.add('in'); return false; } return true; });
      if (!opened && ac.getBoundingClientRect().top < innerHeight * 0.7) setTimeout(open, 750);
    }
    function req() { if (!tick) tick = requestAnimationFrame(frame); }
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
    frame();
    setTimeout(function () { pend.forEach(function (f) { f.classList.add('in'); }); pend = []; open(); }, 8000);   /* 안전장치: 끝내 보이지 않는 일이 없도록 */
  }
  return { html: html, init: init };
})();
