/* V322: 필름 선택·Covered 탭·단계 애니메이션은 정적 표/목록으로 바뀌어 제거(내용은 HTML 에 그대로 보존). */
/* V223 Warranty 페이지 동작 — 필름 선택(연도 블록), Covered/Not covered 전환, 단계 타임라인, 아코디언, 코드 확인(백엔드 없음: 안내만), 스크롤 등장.
   · 값이 확인되지 않은 항목([TBC])은 주소 끝에 ?review 를 붙였을 때만 보입니다(고객 화면에는 노출되지 않음).
   · PDF·연락처·조회 서버처럼 실제 자료가 없는 기능은 가짜 값을 넣지 않고 '아직 연결되지 않음' 안내만 표시합니다. */
(function () {
  'use strict';
  var de = document.documentElement, root = document.getElementById('main');
  if (!root) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var review = /[?&]review(=|&|$)/.test(location.search);
  function $(s, r) { return (r || root).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || root).querySelectorAll(s)); }
  var NETWORK = 'V322network.html';   /* 사이트 전체 헤더의 Find Installer 와 같은 주소 */

  /* 검토 모드 표시 */
  if (review) {
    de.classList.add('wr-review');
    var rb = document.createElement('div'); rb.className = 'wr-rbar'; rb.textContent = 'Review mode · [TBC] items and result previews are visible';
    document.body.appendChild(rb);
  }

  /* 연결되지 않은 버튼·링크: 이동하지 않고 안내만 */
  var tt;
  function note(msg) { var toast = document.getElementById('dpToast'); if (!toast) return; toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('on'); }, 3200); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-pending]'); if (!a || !root.contains(a)) return;
    e.preventDefault(); note(a.getAttribute('data-pending'));
  });

  /* ④ 아코디언 — Make a claim 은 한 번에 하나, FAQ 는 각각 */
  function acc(sel, single) {
    var items = $$(sel);
    items.forEach(function (it) {
      $('button', it).addEventListener('click', function () {
        var on = it.getAttribute('data-open') !== 'true';
        if (single && on) items.forEach(function (o) { o.setAttribute('data-open', 'false'); $('button', o).setAttribute('aria-expanded', 'false'); });
        it.setAttribute('data-open', on); this.setAttribute('aria-expanded', on);
      });
    });
  }
  acc('.wr-fi', false);

  /* ⑤ Check your warranty — 조회 서버가 없으므로 고객 화면은 안내만. 검토 모드에서만 결과 화면 4종을 자리값으로 미리 봄 */
  var form = $('#wrForm'), code = $('#wrCode'), err = $('#wrErr'), res = $('#wrRes'), prev = $$('.wr-chip[data-r]');
  var DL = [['Warranty card code', '[12345]'], ['Customer name', '[J*** L**]'], ['Vehicle', '[Make] [Model]'], ['VIN (last 5)', '[•••••12345]'], ['Installed product', '[Miracle Clear]'], ['Installed parts', '[Full body]'], ['Date of installation', '[Jun 25, 2026]'], ['Installer', '[Shop name]']];
  var FIND = '<a class="wr-btn wr-sm" href="' + NETWORK + '">Find an installer</a>';
  var VIEW = {
    unc: '<div class="wr-r2"><div class="wr-rm"><span class="wr-badge">Not available yet</span><h3>Warranty lookup is not connected yet.</h3><p>Please contact your certified installer to confirm your coverage.</p></div><div class="wr-ra">' + FIND + '</div></div>',
    active: '<div class="wr-r1"><div class="wr-ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><circle class="fg" cx="32" cy="32" r="28"/></svg><span><b>[–.–]</b><small>years left</small></span></div><div class="wr-rm"><span class="wr-badge ok">Active</span><h3>Covered until [date]</h3></div><div class="wr-ra"><a class="wr-btn wr-sm wr-fill" href="#" data-pending="The installer contact has not been provided yet.">Call installer · [Installer contact]</a><a class="wr-btn wr-sm" href="#" data-pending="The warranty certificate has not been provided yet.">Download certificate</a></div></div><dl class="wr-dl">' + DL.map(function (d) { return '<div><dt>' + d[0] + '</dt><dd>' + d[1] + '</dd></div>'; }).join('') + '</dl>',
    expired: '<div class="wr-r2"><div class="wr-rm"><span class="wr-badge">Expired</span><h3>This warranty ended on [date].</h3><p>Your film may still be in great shape. A certified installer can take a look or replace the film.</p></div><div class="wr-ra">' + FIND + '</div></div>',
    nf: '<div class="wr-r2"><div class="wr-rm"><span class="wr-badge">Not found</span><h3>We couldn’t find that code.</h3><p>Check the 5-digit code on your warranty card, or ask your installer.</p></div><div class="wr-ra">' + FIND + '</div></div>'
  };
  function show(k) { if (!k || k === 'before') { res.hidden = true; res.innerHTML = ''; return; } res.innerHTML = VIEW[k]; res.hidden = false; }
  prev.forEach(function (b) { b.addEventListener('click', function () { prev.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); }); err.hidden = true; show(b.getAttribute('data-r')); }); });
  code.addEventListener('input', function () { code.value = code.value.replace(/\D/g, '').slice(0, 5); err.hidden = true; });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!/^\d{5}$/.test(code.value)) { err.textContent = 'Enter the 5-digit code from your warranty card.'; err.hidden = false; res.hidden = true; return; }
    err.hidden = true;
    if (review) { var on = prev.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0], k = on ? on.getAttribute('data-r') : 'before'; if (k === 'before') { k = 'active'; prev[1].click(); return; } show(k); }
    else show('unc');
  });

  /* ⑥ 스크롤 등장 — 화면에 들어올 때 한 번: 페이드 인 + 22px 상승. 움직임 줄이기이면 바로 표시 */
  if (rm) return;
  de.classList.add('wr-js');
  var pend = $$('.wr-rv'), tick = 0;
  function frame() { tick = 0; var lim = innerHeight * .9; pend = pend.filter(function (f) { if (f.offsetParent !== null && f.getBoundingClientRect().top < lim) { f.classList.add('in'); return false; } return true; }); }
  function req() { if (!tick) tick = requestAnimationFrame(frame); }
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); frame();
  setTimeout(function () { pend.forEach(function (f) { f.classList.add('in'); }); pend = []; }, 3000);
})();
