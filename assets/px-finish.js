/* V223 Miracle Phantom — SATIN / GLOSS 프레임 인터랙션 (Phantom 상세 페이지 전용).
   Miracle Clear Satin(product-page.js 의 pxSeq)과 같은 구조·조작: 같은 .px-seq 스테이지·하단 좌/우 버튼·모바일 배치, 보간 .24 이동 / 마우스 드래그·터치 스와이프(화면에 보이는 손잡이·카운터는 없음) / 키보드(←→).
   · 첨부 원본 프레임 150장 전부를 하나의 연속 시퀀스로 사용(누락·삭제 없음). 원본 1번 = GLOSS, 150번 = SATIN.
   · V223: 중앙 손잡이(.px-seq-kn, M 과 같은 모양·크기·위치) 복구, 입력 방향 = 프레임 번호 방향.
   · 화면 배치: 왼쪽 끝 = SATIN(150번), 오른쪽 끝 = GLOSS(1번). SATIN/GLOSS 버튼 = 해당 끝으로 이동(M 의 좌/우 버튼과 같음), ◀ ▶ = 한 프레임씩(누르고 있으면 연속).
   · 프레임은 섞지 않고 가장 가까운 한 장만 표시. 150장 모두 미리 불러오며(없는 프레임은 가장 가까운 불러온 프레임 표시) 불러오는 방식만 최적화합니다. */
window.PX_FINISH = (function () {
  'use strict';
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var CL = '<svg viewBox="0 0 7 12" aria-hidden="true"><path d="M6 1L1 6l5 5"/></svg>', CR = '<svg viewBox="0 0 7 12" aria-hidden="true"><path d="M1 1l5 5-5 5"/></svg>';
  function html(F) {
    return '<div class="px-seq px-fin" id="pxFin"><div class="px-seq-st" id="pxFinSt" tabindex="0" role="group" aria-label="' + esc(F.groupLabel) + '">'
      + '<picture class="px-seq-sh"><source media="(max-width:820px)" srcset="' + F.dir + 'shadow-m.webp"><img src="' + F.dir + 'shadow-d.webp" alt="" draggable="false" decoding="async"></picture>'
      + '<canvas class="px-seq-cv" id="fnCv" width="' + F.w + '" height="' + F.h + '" role="img" aria-label="' + esc(F.alt) + '"></canvas>'
      + '<span class="px-seq-kn" id="fnKn" role="slider" tabindex="0" aria-orientation="horizontal" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-label="Frame position">' + CL + CR + '</span>'
      + '<div class="px-seq-op">' + F.opts.map(function (x, i) { return '<button type="button" class="px-tag ' + (i ? 'px-seq-b' : 'px-seq-a') + '" data-to="' + (F.edge ? (i ? Math.round(F.edge[F.n - 1] * 1000) / 10 : Math.round(F.edge[0] * 1000) / 10) : (i ? 0 : 100)) + '" aria-pressed="false">' + esc(x.label) + '</button>'; }).join('') + '</div>'
      + '<p class="fn-live" aria-live="polite"></p></div></div>';
  }
  function init(root, F) {
    var box = root.querySelector('#pxFin'); if (!box) return;
    var N = F.n, st = box.querySelector('#pxFinSt'), cv = box.querySelector('#fnCv'), cx = cv.getContext('2d'), kn = box.querySelector('#fnKn'), live = box.querySelector('.fn-live');
    var oA = box.querySelector('.px-seq-a'), oB = box.querySelector('.px-seq-b');
    var mq = matchMedia('(prefers-reduced-motion: reduce)'), sfx = matchMedia('(max-width:820px)').matches ? 'm' : 'd';
    var imgs = [], ok = [], cur = (LO + HI) / 2, tgt = (LO + HI) / 2, raf = 0, drag = false, start = null, shown = -1, fnow = 1, nOk = 0;
    var EX = F.edge || null, LO = EX ? EX[0] * 100 : 0, HI = EX ? EX[N - 1] * 100 : 100, U = (HI - LO) / (N - 1); cur = tgt = (LO + HI) / 2;   /* V322: F.edge(프레임별 와이프 경계선 위치)가 있으면 손잡이=경계선(Miracle Clear Satin 방식), 없으면 기존 선형 */
    function src(f) { return F.dir + 'f' + ('00' + f).slice(-3) + '-' + sfx + '.webp'; }
    function load(f) { if (f < 1 || f > N || imgs[f]) return; var im = new Image(); im.decoding = 'async'; im.onload = function () { ok[f] = true; nOk++; if (f === fnow) draw(fnow, true); }; im.src = src(f); imgs[f] = im; }
    function nearest(f) { for (var d = 0; d < N; d++) { if (f - d >= 1 && ok[f - d]) return f - d; if (f + d <= N && ok[f + d]) return f + d; } return -1; }
    function draw(f, force) { var i = nearest(f); if (i < 0 || (i === shown && !force)) return; shown = i; cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(imgs[i], 0, 0, cv.width, cv.height); }
    /* 위치 v(0~100): 원본 프레임 순서 그대로 — 왼쪽 0 = 1번(GLOSS) … 오른쪽 100 = 150번(SATIN). 마우스/손가락/손잡이가 오른쪽으로 가면 프레임 번호도 커짐 */
    function frameAt(v) {
      if (!EX) return 1 + Math.round(v / 100 * (N - 1));
      var x = v / 100; if (x <= EX[0]) return 1; if (x >= EX[N - 1]) return N;
      var lo = 0, hi = N - 1; while (hi - lo > 1) { var m = (lo + hi) >> 1; if (EX[m] <= x) lo = m; else hi = m; }
      return 1 + (x - EX[lo] >= EX[hi] - x ? hi : lo);
    }
    function paint(v) {
      var f = frameAt(v); fnow = f; load(f); draw(f);
      st.style.setProperty('--px', (EX ? EX[f - 1] * 100 : 6 + v * 0.88).toFixed(2) + '%'); st.style.setProperty('--py', '51.4%');
      kn.setAttribute('aria-valuenow', Math.round(EX ? (v - LO) / (HI - LO) * 100 : v)); kn.setAttribute('aria-valuetext', EX ? (f < 4 ? F.opts[0].label : f > N - 3 ? F.opts[1].label : F.opts[0].label + ' to ' + F.opts[1].label) : (v < 3 ? 'Gloss, ' : v > 97 ? 'Satin, ' : '') + 'frame ' + f + ' of ' + N);
      live.textContent = EX ? (f < 4 ? F.opts[0].label : f > N - 3 ? F.opts[1].label : 'Frame ' + f + ' of ' + N) : (v < 3 ? 'Gloss' : v > 97 ? 'Satin' : 'Frame') + ', frame ' + f + ' of ' + N;
      var ga = EX ? f < N / 2 - .5 : v > 50.5, gb = EX ? f > N / 2 + 1.5 : v < 49.5; oA.classList.toggle('is-on', ga); oB.classList.toggle('is-on', gb); oA.setAttribute('aria-pressed', ga); oB.setAttribute('aria-pressed', gb);
    }
    function tick() { cur += (tgt - cur) * (mq.matches ? 1 : .24); if (Math.abs(tgt - cur) < .04) cur = tgt; paint(cur); raf = cur === tgt ? 0 : requestAnimationFrame(tick); }
    function go(v) { tgt = Math.max(LO, Math.min(HI, v)); if (!raf) raf = requestAnimationFrame(tick); }
    var pct = function (e) { var r = st.getBoundingClientRect(); var p = (e.clientX - r.left) / r.width * 100; return EX ? p : (p - 6) / 0.88; };
    var near = function (e) { var r = kn.getBoundingClientRect(); return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) < 48; };
    var stop = function (e) { if (!drag && !start) return; drag = false; start = null; st.classList.remove('is-drag'); try { st.releasePointerCapture(e.pointerId); } catch (_) {} };
    st.addEventListener('pointerdown', function (e) {
      if (e.button > 0 || (e.target.closest && e.target.closest('.px-seq-op'))) return;
      if (e.pointerType === 'mouse' || near(e)) { drag = true; st.classList.add('is-drag'); try { st.setPointerCapture(e.pointerId); } catch (_) {} go(pct(e)); }
      else start = { x: e.clientX, y: e.clientY, id: e.pointerId };
    });
    st.addEventListener('pointermove', function (e) {
      if (drag) { go(pct(e)); return; }
      if (start && Math.abs(e.clientX - start.x) > 7 && Math.abs(e.clientX - start.x) > Math.abs(e.clientY - start.y)) { drag = true; start = null; st.classList.add('is-drag'); try { st.setPointerCapture(e.pointerId); } catch (_) {} go(pct(e)); }
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { st.addEventListener(n, stop); });
    [oA, oB].forEach(function (b) { b.addEventListener('click', function () { go(+b.getAttribute('data-to')); }); });
    box.addEventListener('keydown', function (e) {
      var k = { ArrowLeft: -U, ArrowRight: U, ArrowDown: -U, ArrowUp: U, PageDown: -U * 10, PageUp: U * 10 }[e.key];
      if (k && (e.target === st || e.target === kn)) { e.preventDefault(); go(Math.round((tgt - LO) / U) * U + LO + k); } else if ((e.target === st || e.target === kn) && e.key === 'Home') { e.preventDefault(); go(LO); } else if ((e.target === st || e.target === kn) && e.key === 'End') { e.preventDefault(); go(HI); }
    });
    paint((LO + HI) / 2); load(1); load(N); load(75);
    /* 미리 불러오기: 150장 전부. 8장 간격 → 나머지 순서(M 과 같음), 화면 근처에서 시작 */
    var started = false;
    function loadAll() { if (started) return; started = true; var a = [], i; for (i = 1; i <= N; i += 8) a.push(i); for (i = 1; i <= N; i++) a.push(i); var p = 0; (function step() { for (var j = 0; j < 6 && p < a.length; j++, p++) load(a[p]); if (p < a.length) setTimeout(step, 40); })(); }
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { loadAll(); ob.disconnect(); if (!mq.matches) setTimeout(function () { var mid = (LO + HI) / 2, nud = mid - (HI - LO) * .1; if (tgt === mid && !drag) { go(nud); setTimeout(function () { if (tgt === nud && !drag) go(mid); }, 650); } }, 500); } }, { rootMargin: '600px 0px' }).observe(st); else loadAll();
    window.PX_FINISH.state = function () { return { f: fnow, v: Math.round(cur * 10) / 10, ready: nOk, shown: shown, a: oA.classList.contains('is-on'), b: oB.classList.contains('is-on') }; };
    window.PX_FINISH.go = go; window.PX_FINISH.loadAll = loadAll; window.PX_FINISH.U = U;
  }
  return { html: html, init: init, state: function () { return {}; } };
})();
