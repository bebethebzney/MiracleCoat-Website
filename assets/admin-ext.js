/* ═════ Admin — Members / Referrers / Referral links / Promo banner 화면 (V322) — MOCK ═════
 * 시연 영상(Super Admin) 기준의 4개 화면. 데이터·권한 확인은 assets/admin-data.js(MCAdminAPI)가 맡고 여기는 화면만 그립니다.
 * admin.js 가 MCAdminExt(UI) 로 불러 가며, 반환 객체의 pages / nav / click / input / change / submit 을 연결합니다. */
window.MCAdminExt = function (UI) {
  'use strict';
  var A = UI.A, esc = UI.esc, badge = UI.badge, toast = UI.toast, IS_SUPER = UI.IS_SUPER, ROLE_NAME = UI.ROLE_NAME, ROLE = UI.ROLE;
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function dis() { return IS_SUPER ? '' : ' disabled aria-disabled="true"'; }
  function lockNote(what) {
    return IS_SUPER ? '' : '<div class="lockp" role="note"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><div><b>Super Admin only</b><p>Your role (' + ROLE_NAME[ROLE] + ') can view this page but can’t ' + esc(what) + '. The server must refuse these requests too, not only the screen.</p></div></div>';
  }
  function money(n) { return '$' + Number(n || 0).toLocaleString('en-US'); }
  function short(n) { n = Number(n); if (!n) return '$0'; return n >= 1000 ? '$' + (Math.round(n / 100) / 10).toString().replace(/\.0$/, '') + 'k' : '$' + n; }
  function tierBadge(t) { return t ? '<span class="x-tier">' + esc(t) + '</span>' : '<span class="muted">—</span>'; }
  function note(t) { return '<p class="anote">' + t + '</p>'; }

  /* ══════════ Members ══════════ */
  var M = { tab: 'all', who: 'all', q: '', sel: null, chk: {}, per: 10, page: 1 };
  var STC = { Pending: 'amber', Active: 'green', Inactive: 'gray' };
  function memList() {
    var q = M.q.trim().toLowerCase();
    return A.members().filter(function (m) {
      if (M.tab !== 'all' && m.status.toLowerCase() !== M.tab) return false;
      if (M.who === 'user' && m.role !== 'USER') return false;
      if (M.who === 'partner' && m.role !== 'PARTNER') return false;
      return !q || (m.shop + ' ' + m.contact + ' ' + m.email).toLowerCase().indexOf(q) > -1;
    });
  }
  function pMembers() {
    var all = A.members(), pend = all.filter(function (m) { return m.status === 'Pending'; }).length;
    if (!M.sel || !all.some(function (m) { return m.id === M.sel; })) M.sel = all[0] ? all[0].id : null;
    return lockNote('approve, decline or change members') +
      '<p class="x-sub" id="xMemCount"></p>' +
      '<section class="card tw x-split"><div class="x-main"><div class="x-bar"><div class="x-seg" role="tablist" aria-label="Member status" id="xMemTabs"></div>' +
      '<select class="x-sel" id="xMemWho" aria-label="Member type"><option value="all">All members</option><option value="user">Users</option><option value="partner">Partners</option></select>' +
      '<input class="x-q" id="xMemQ" type="search" placeholder="Search email, name, business" aria-label="Search members"></div>' +
      '<div id="xMemBulk"></div><div class="x-scroll"><table class="tbl x-tbl" id="xMemTbl"></table></div><div class="x-foot" id="xMemFoot"></div></div>' +
      '<aside class="x-side" id="xMemSide" aria-label="Member details"></aside></section>' +
      note('Members page: approve or decline new sign-ups, change a member’s tier or role, and filter the list. Select several rows for bulk actions. “Partner” is the role that unlocks My referrals. Sample data — the list shows the sample members only.');
  }
  function memDraw() {
    var all = A.members(), pend = all.filter(function (m) { return m.status === 'Pending'; }).length, L = memList();
    var cnt = $('#xMemCount'); if (!cnt) return;
    cnt.innerHTML = all.length + ' members' + (pend ? ' · <b class="x-pend">' + pend + ' pending approval</b>' : '');
    var tabs = [['all', 'All', ''], ['pending', 'Pending', pend], ['active', 'Active', ''], ['inactive', 'Inactive', '']];
    $('#xMemTabs').innerHTML = tabs.map(function (t) { return '<button type="button" role="tab" data-x="mtab" data-v="' + t[0] + '" aria-selected="' + (M.tab === t[0]) + '">' + t[1] + (t[2] !== '' ? ' · ' + t[2] : '') + '</button>'; }).join('');
    $('#xMemWho').value = M.who;
    var pages = Math.max(1, Math.ceil(L.length / M.per)); if (M.page > pages) M.page = pages;
    var rows = L.slice((M.page - 1) * M.per, M.page * M.per);
    var allOn = rows.length && rows.every(function (m) { return M.chk[m.id]; });
    $('#xMemTbl').innerHTML = '<thead><tr><th class="x-ck"><input type="checkbox" data-x="mall" aria-label="Select all shown"' + (allOn ? ' checked' : '') + (IS_SUPER ? '' : ' disabled') + '></th><th>Member</th><th>Tier</th><th>Role</th><th>Status</th></tr></thead><tbody>' +
      (rows.length ? rows.map(function (m) {
        return '<tr data-x="mrow" data-id="' + m.id + '" tabindex="0" aria-selected="' + (M.sel === m.id) + '"><td class="x-ck"><input type="checkbox" data-x="mchk" data-id="' + m.id + '" aria-label="Select ' + esc(m.shop) + '"' + (M.chk[m.id] ? ' checked' : '') + (IS_SUPER ? '' : ' disabled') + '></td>' +
          '<td data-l="Member"><b>' + esc(m.shop) + '</b><small>' + esc(m.contact) + ' · ' + esc(m.email) + '</small></td><td data-l="Tier">' + tierBadge(m.tier) + '</td><td data-l="Role"><span class="x-role">' + esc(m.role) + '</span></td><td data-l="Status">' + badge(m.status, STC[m.status]) + '</td></tr>';
      }).join('') : '<tr><td colspan="5" class="empty">No members match.</td></tr>') + '</tbody>';
    $('#xMemFoot').innerHTML = '<span>Rows per page: ' + [10, 25, 50, 100].map(function (n) { return '<button type="button" class="x-lk" data-x="mper" data-v="' + n + '" aria-pressed="' + (M.per === n) + '">' + n + '</button>'; }).join(' · ') + '</span>' +
      '<span class="x-pg"><button type="button" class="x-lk" data-x="mpg" data-v="-1"' + (M.page <= 1 ? ' disabled' : '') + '>‹ Previous</button> ' + Array.apply(null, Array(pages)).map(function (_, i) { return '<button type="button" class="x-lk" data-x="mpg" data-v="' + (i + 1) + '" aria-current="' + (M.page === i + 1) + '">' + (i + 1) + '</button>'; }).join(' ') + ' <button type="button" class="x-lk" data-x="mpg" data-v="+1"' + (M.page >= pages ? ' disabled' : '') + '>Next ›</button></span>';
    var ids = Object.keys(M.chk).filter(function (k) { return M.chk[k]; });
    $('#xMemBulk').innerHTML = ids.length ? '<div class="x-bulk" role="toolbar" aria-label="Bulk actions"><b>' + ids.length + ' selected</b><button type="button" class="x-bb pri" data-x="mbulk" data-v="approve"' + dis() + '>Approve</button><button type="button" class="x-bb" data-x="mbulk" data-v="decline"' + dis() + '>Decline</button>' +
      '<select class="x-sel dk" data-x="mbtier" aria-label="Change tier"' + dis() + '><option value="">Change tier…</option>' + A.tiers().map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select>' +
      '<select class="x-sel dk" data-x="mbrole" aria-label="Change role"' + dis() + '><option value="">Change role…</option>' + A.roles().map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select><button type="button" class="x-bb ghost" data-x="mclear">Clear</button></div>' : '';
    memSide();
  }
  function memSide() {
    var m = A.members().filter(function (x) { return x.id === M.sel; })[0], el = $('#xMemSide'); if (!el) return;
    if (!m) { el.innerHTML = '<p class="muted">Select a member to see details.</p>'; return; }
    var acts = m.status === 'Pending' ? '<button type="button" class="btn pri" data-x="mact" data-v="approve"' + dis() + '>Approve</button><button type="button" class="btn" data-x="mact" data-v="decline"' + dis() + '>Decline</button>'
      : m.status === 'Active' ? '<button type="button" class="btn" data-x="mact" data-v="deactivate"' + dis() + '>Deactivate</button>' : '<button type="button" class="btn pri" data-x="mact" data-v="reactivate"' + dis() + '>Reactivate</button>';
    el.innerHTML = '<div class="x-sh"><span class="x-eb">MEMBER DETAILS</span>' + badge(m.status, STC[m.status]) + '</div><h2 class="x-name">' + esc(m.shop) + '</h2><p class="x-sm">' + esc(m.contact) + '</p>' +
      '<dl class="x-dl"><dt>Email</dt><dd>' + esc(m.email) + '</dd><dt>Phone</dt><dd>' + esc(m.phone || '—') + '</dd><dt>Location</dt><dd>' + esc(m.loc || '—') + '</dd><dt>Joined</dt><dd>' + esc(m.joined || '—') + '</dd><dt>Referred by (code)</dt><dd>' + esc(m.ref || '—') + '</dd></dl>' +
      '<div class="x-two"><label class="x-fl"><span>Tier</span><select class="x-sel" data-x="mtier" aria-label="Tier"' + dis() + '>' + A.tiers().map(function (t) { return '<option' + (t === m.tier ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></label>' +
      '<label class="x-fl"><span>Role</span><select class="x-sel" data-x="mrole" aria-label="Role"' + dis() + '>' + A.roles().map(function (t) { return '<option' + (t === m.role ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></label></div>' +
      '<div class="x-acts">' + acts + '</div><p class="msg" id="xMemMsg" role="status"></p>';
  }
  function memDo(ids, act, value, okMsg) {
    var r = A.memberAct({ ids: ids, act: act, value: value });
    if (!r.ok) { toast(r.message || 'Could not save.'); if (r.error === 'FORBIDDEN') UI.render(); return false; }
    toast(okMsg(r) + (r.skipped ? ' ' + r.skipped + ' skipped (not applicable).' : '') + ' Added to the audit log.'); M.chk = {}; memDraw(); return true;
  }

  /* ══════════ Referrers ══════════ */
  var RF = { sel: 'R-2', q: '' };
  function pReferrers() {
    return '<div class="x-two-col"><section class="card x-rl"><input class="x-q" id="xRfQ" type="search" placeholder="Search name, email or code" aria-label="Search referrers"><p class="x-sm2" id="xRfN"></p><ul class="x-list" id="xRfList"></ul></section><section class="card x-rd" id="xRfDet" aria-live="polite"></section></div>' +
      note('Referral performance: pick a referrer on the left to see monthly sales and the dealers they referred. The list is sorted by sales. Sample data — monthly sales are available for Wrap King Media and Sync Wraps only; sales figures do not move when dealers are reassigned.');
  }
  function rfList() {
    var q = RF.q.trim().toLowerCase(), L = A.referrers().filter(function (r) { return r.code; }).sort(function (a, b) { return b.sales - a.sales; })
      .filter(function (r) { return !q || (r.name + ' ' + r.email + ' ' + r.code).toLowerCase().indexOf(q) > -1; });
    $('#xRfN').innerHTML = '<span>' + L.length + ' referrer' + (L.length === 1 ? '' : 's') + '</span><span>Sorted by sales</span>';
    $('#xRfList').innerHTML = L.length ? L.map(function (r) {
      return '<li><button type="button" class="x-ri" data-x="rsel" data-id="' + r.id + '" aria-current="' + (RF.sel === r.id) + '"><span class="x-r1"><b>' + esc(r.name) + '</b><em>' + money(r.sales) + '</em></span><span class="x-r2"><span class="x-tag">' + esc(r.region) + '</span> Code ' + esc(r.code) + ' · ' + r.dealers + ' dealers</span></button></li>';
    }).join('') : '<li class="muted x-none">No referrers match.</li>';
    if (!L.some(function (r) { return r.id === RF.sel; }) && L.length) RF.sel = L[0].id;
    rfDet();
  }
  function rfDet() {
    var r = A.referrer(RF.sel), el = $('#xRfDet'); if (!el) return; if (!r) { el.innerHTML = '<p class="muted">Select a referrer.</p>'; return; }
    var ds = A.dealers().filter(function (d) { return d.ref === r.id; }).sort(function (a, b) { return (b.sales || 0) - (a.sales || 0); });
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], chart;
    if (r.monthly) { var mx = Math.max.apply(null, r.monthly.map(function (v) { return v || 0; })) || 1;
      chart = '<div class="x-chart" role="img" aria-label="Monthly sales 2026">' + r.monthly.map(function (v, i) { var h = v ? Math.max(4, Math.round(v / mx * 100)) : 0; return '<div class="x-col"><span class="x-v">' + (v == null ? '' : short(v)) + '</span><i class="' + (i === 11 ? 'last' : '') + '" style="height:' + h + '%"></i><span class="x-m">' + MON[i] + '</span></div>'; }).join('') + '</div>' + (mx === 1 && !r.sales ? '<p class="muted x-sm">No sales yet.</p>' : '');
    } else chart = '<p class="x-empty">Monthly sales for this referrer are not part of the sample data.</p>';
    el.innerHTML = '<div class="x-rh"><div><span class="x-eb">REFERRER</span><h2 class="x-name">' + esc(r.name) + '</h2><p class="x-sm">' + esc(r.email || '—') + ' · ' + esc(r.region) + '</p></div><div class="x-code"><span class="x-eb">CODE</span><b>' + esc(r.code) + '</b></div></div>' +
      '<div class="x-kpis"><div><span>Referred dealers</span><b>' + r.dealers + '</b></div><div><span>Sales · 2026</span><b>' + money(r.sales) + '</b></div><div><span>Sales · Dec</span><b>' + (r.dec == null ? '—' : money(r.dec)) + '</b></div></div>' +
      '<h3 class="x-h3">Monthly sales · 2026</h3>' + chart +
      '<div class="x-dh"><h3 class="x-h3">Referred dealers</h3><a class="x-more" href="#links">Manage links →</a></div><div class="x-scroll"><table class="tbl x-tbl"><thead><tr><th>Shop</th><th>Location</th><th>Tier</th><th class="r">Sales · 2026</th></tr></thead><tbody>' +
      (ds.length ? ds.map(function (d) { return '<tr><td data-l="Shop"><b>' + esc(d.name) + '</b></td><td data-l="Location">' + esc(d.loc || '—') + '</td><td data-l="Tier">' + tierBadge(d.tier) + '</td><td class="r" data-l="Sales">' + (d.sales == null ? '—' : money(d.sales)) + '</td></tr>'; }).join('') : '<tr><td colspan="4" class="empty">No referred dealers.</td></tr>') + '</tbody></table></div>' +
      (r.dealers > ds.length ? '<p class="x-sm2 x-fn">Showing ' + ds.length + ' of ' + r.dealers + ' referred dealers (the rest are not in the sample data).</p>' : '');
  }

  /* ══════════ Referral links ══════════ */
  var L = { tab: 'all', q: '', chk: {}, to: '', from: '', hto: '', confirm: false };
  function refOpts(sel, ph, withCount, skipId) {
    return '<option value="">' + ph + '</option>' + A.referrers().filter(function (r) { return r.code && r.id !== skipId; }).map(function (r) { return '<option value="' + r.id + '"' + (sel === r.id ? ' selected' : '') + '>' + esc(r.name) + (withCount ? ' (' + r.dealers + ')' : '') + '</option>'; }).join('');
  }
  function pLinks() {
    return lockNote('assign referrers or hand over dealers') +
      '<section class="card x-hand"><div><b>Hand over all dealers</b><p class="x-sm2">Moves every dealer from one referrer to another, e.g. when a rep leaves.</p></div><div class="x-hf"><select class="x-sel" id="xHFrom" aria-label="From referrer"' + dis() + '></select><span aria-hidden="true">→</span><select class="x-sel" id="xHTo" aria-label="To referrer"' + dis() + '></select><button type="button" class="btn pri" data-x="hmove"' + dis() + '>Move dealers</button></div></section>' +
      '<p class="msg" id="xHMsg" role="status"></p>' +
      '<div class="x-two-col x-lk2"><section class="card tw x-ll"><div class="x-bar"><div class="x-seg" role="tablist" id="xLTabs"></div><input class="x-q" id="xLQ" type="search" placeholder="Search dealer or email" aria-label="Search dealers"></div><div id="xLBulk"></div><div class="x-scroll"><table class="tbl x-tbl" id="xLTbl"></table></div><div class="x-foot" id="xLFoot"></div></section>' +
      '<section class="card x-rp"><h3 class="x-h3">Referrers</h3><p class="x-sm2">Members with the partner role. Give each one a code to unlock My referrals.</p><ul class="x-list plain" id="xRP"></ul></section></div>' +
      note('Referral links: every dealer and their current referrer. Select dealers to assign a referrer or remove one (this replaces the current referrer). Right: partner accounts with their code, or Issue code if they don’t have one yet. Top: hand over all dealers from one referrer to another. Sample data — the list shows the sample dealers only.');
  }
  function lDraw() {
    if (!$('#xLTbl')) return;
    var all = A.dealers(), refs = A.referrers(), name = function (id) { var r = refs.filter(function (x) { return x.id === id; })[0]; return r ? r.name : null; };
    var q = L.q.trim().toLowerCase();
    var list = all.filter(function (d) { return (L.tab === 'all' || (L.tab === 'none' ? !d.ref : !!d.ref)) && (!q || (d.name + ' ' + d.email).toLowerCase().indexOf(q) > -1); });
    var tabs = [['all', 'All'], ['none', 'No referrer'], ['has', 'Has referrer']];
    $('#xLTabs').innerHTML = tabs.map(function (t) { return '<button type="button" role="tab" data-x="ltab" data-v="' + t[0] + '" aria-selected="' + (L.tab === t[0]) + '">' + t[1] + '</button>'; }).join('');
    var allOn = list.length && list.every(function (d) { return L.chk[d.id]; });
    $('#xLTbl').innerHTML = '<thead><tr><th class="x-ck"><input type="checkbox" data-x="lall" aria-label="Select all shown"' + (allOn ? ' checked' : '') + (IS_SUPER ? '' : ' disabled') + '></th><th>Dealer</th><th>Current referrer</th></tr></thead><tbody>' +
      (list.length ? list.map(function (d) { var n = name(d.ref); return '<tr><td class="x-ck"><input type="checkbox" data-x="lchk" data-id="' + d.id + '" aria-label="Select ' + esc(d.name) + '"' + (L.chk[d.id] ? ' checked' : '') + (IS_SUPER ? '' : ' disabled') + '></td><td data-l="Dealer"><b>' + esc(d.name) + '</b><small>' + esc(d.email || '—') + ' · ' + esc(d.region) + '</small></td><td data-l="Referrer">' + (n ? esc(n) : '<span class="muted">None</span>') + '</td></tr>'; }).join('') : '<tr><td colspan="3" class="empty">No dealers match.</td></tr>') + '</tbody>';
    $('#xLFoot').innerHTML = '<span>Showing ' + list.length + ' of ' + all.length + ' dealers</span>';
    var ids = Object.keys(L.chk).filter(function (k) { return L.chk[k]; });
    $('#xLBulk').innerHTML = ids.length ? '<div class="x-bulk" role="toolbar" aria-label="Bulk actions"><b>' + ids.length + ' selected</b><span class="x-at">Assign to</span><select class="x-sel dk" id="xLTo" aria-label="Assign to referrer"' + dis() + '>' + refOpts(L.to, 'Choose…', false) + '</select><button type="button" class="x-bb acc" data-x="lassign"' + dis() + '>Assign</button><button type="button" class="x-bb" data-x="lremove"' + dis() + '>Remove referrer</button><button type="button" class="x-bb ghost" data-x="lclear">Clear</button></div>' : '';
    $('#xHFrom').innerHTML = refOpts(L.from, 'From…', true); $('#xHTo').innerHTML = refOpts(L.hto, 'To…', false);
    $('#xRP').innerHTML = refs.filter(function (r) { return r.role !== 'x'; }).map(function (r) {
      return '<li class="x-pr"><div><b>' + esc(r.name) + '</b><small>' + esc(r.email || '—') + '</small></div>' + (r.code ? '<div class="x-pc"><b>' + esc(r.code) + '</b><small>' + r.dealers + ' dealers</small></div>' : '<button type="button" class="btn sm" data-x="lissue" data-id="' + r.id + '"' + dis() + '>Issue code</button>') + '</li>'; }).join('');
  }

  /* ══════════ Promo banner ══════════ */
  var P = { draft: null, loaded: false, errs: {} };
  function pStart() { var s = A.promoGet(); P.draft = JSON.parse(JSON.stringify(s.current)); P.errs = {}; }
  function stChip(b) {
    var P_ = window.MCPromo, st = P_.state(b);
    return st === 'live' ? '<span class="b b-green">● Live · until ' + P_.label(b.until) + '</span>' : st === 'scheduled' ? '<span class="b b-amber">Scheduled · starts ' + P_.label(b.from) + '</span>' : st === 'ended' ? '<span class="b b-gray">Ended</span>' : '<span class="b b-gray">Hidden</span>';
  }
  function pPromo() {
    var s = A.promoGet(); pStart();
    return lockNote('save the promo banner') +
      '<div class="x-promo"><div><section class="card x-pc1"><div class="x-ph"><h2>Current banner</h2><span id="xPChip"></span></div><form id="xPForm" novalidate data-x="pform" autocomplete="off"></form></section>' +
      '<section class="card tw x-past"><h3>Past banners</h3><table class="tbl"><thead><tr><th>Title</th><th>Dates</th><th>Status</th><th></th></tr></thead><tbody id="xPast"></tbody></table></section></div>' +
      '<aside class="x-prev" aria-label="Dashboard preview"><span class="x-eb">DASHBOARD PREVIEW</span><div class="x-pcard" id="xPPrev"></div><p class="x-sm2">Dealers see this on Home, linking to Shop (all films).</p></aside></div>' +
      note('Promo banner: the dashboard’s single promo slot. One banner at a time — image, title, one detail line, where it links, and the dates it shows. The preview matches the dashboard card. Turning it off (or passing the end date) hides the slot so the dashboard never shows an expired offer. Discount codes themselves are still created in Shopify.');
  }
  function pDraw() {
    var f = $('#xPForm'); if (!f) return; var d = P.draft, Pm = window.MCPromo, e = P.errs, ro = dis();
    f.innerHTML = '<div class="f"><span>Banner image<b class="req">*</b></span><div class="x-drop' + (e.image ? ' bad' : '') + '" id="xDrop" tabindex="0" role="button" aria-label="Banner image: drop an image or browse"' + (IS_SUPER ? '' : ' aria-disabled="true"') + '><input type="file" id="xFile" accept="image/jpeg,image/png" hidden' + ro + '>' +
      (d.image ? '<img src="' + esc(d.image) + '" alt="">' : '') + '<span><b>Drop an image or browse</b><small>JPG or PNG · 1200 × 1140 px (about square) · up to 2 MB</small></span></div><span class="fe' + (e.image ? ' bad' : '') + '">' + esc(e.image || 'Keep key text in the middle: the card is 320 px wide on the dashboard.') + '</span></div>' +
      '<label class="f"><span>Image description (for screen readers)</span><input name="alt" value="' + esc(d.alt) + '"' + ro + '><span class="fe' + (e.alt ? ' bad' : '') + '">' + esc(e.alt || '') + '</span></label>' +
      '<div class="g2"><label class="f"><span>Title<b class="req">*</b></span><input name="title" maxlength="40" value="' + esc(d.title) + '"' + ro + '><span class="fe' + (e.title ? ' bad' : '') + '" id="xTl">' + esc(e.title || (40 - (d.title || '').length) + ' characters left') + '</span></label>' +
      '<label class="f"><span>Detail line</span><input name="detail" maxlength="80" value="' + esc(d.detail) + '"' + ro + '><span class="fe' + (e.detail ? ' bad' : '') + '">' + esc(e.detail || 'Discount code, end date or one short fact') + '</span></label></div>' +
      '<div class="g2"><label class="f"><span>Link to</span><select name="link" class="x-sel"' + ro + '>' + [['shop', 'Shop (all films)'], ['warranty', 'Warranty'], ['marketing', 'Marketing materials'], ['custom', 'Custom URL']].map(function (o) { return '<option value="' + o[0] + '"' + (d.link === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select><span class="fe"></span></label>' +
      '<label class="f"><span>Custom URL</span><input name="url" type="url" placeholder="https://" value="' + esc(d.url) + '"' + (IS_SUPER && d.link === 'custom' ? '' : ' disabled') + '><span class="fe' + (e.url ? ' bad' : '') + '">' + esc(e.url || 'Only for “Custom URL”') + '</span></label></div>' +
      '<div class="g2"><label class="f"><span>Show from</span><input name="from" type="date" value="' + esc(d.from) + '"' + ro + '><span class="fe' + (e.from ? ' bad' : '') + '">' + esc(e.from || '') + '</span></label>' +
      '<label class="f"><span>Show until</span><input name="until" type="date" value="' + esc(d.until) + '"' + ro + '><span class="fe' + (e.until ? ' bad' : '') + '">' + esc(e.until || 'The slot hides itself after this date.') + '</span></label></div>' +
      '<div class="x-pfoot"><label class="chk"><input type="checkbox" name="show"' + (d.show ? ' checked' : '') + ro + '><span>Show on dealer dashboards</span></label><div class="fa"><button type="button" class="btn" data-x="pdiscard"' + ro + '>Discard</button><button type="submit" class="btn pri"' + ro + '>Save banner</button></div></div><p class="msg" id="xPMsg" role="status"></p>';
    pPrev();
    var s = A.promoGet(); $('#xPChip').innerHTML = stChip(s.current);
    $('#xPast').innerHTML = s.past.length ? s.past.map(function (b, i) { return '<tr><td data-l="Title"><b>' + esc(b.title) + '</b></td><td data-l="Dates">' + Pm.label(b.from) + ' – ' + Pm.label(b.until) + '</td><td data-l="Status">' + badge('Ended', 'gray') + '</td><td class="r"><button type="button" class="x-reuse" data-x="preuse" data-i="' + i + '"' + ro + '>Reuse</button></td></tr>'; }).join('') : '<tr><td colspan="4" class="empty">No past banners.</td></tr>';
  }
  function pPrev() { var d = P.draft, el = $('#xPPrev'); if (!el) return; el.innerHTML = '<div class="x-pimg">' + (d.image ? '<img src="' + esc(d.image) + '" alt="' + esc(d.alt) + '">' : '<span>[No image]</span>') + '</div><div class="x-ptx"><b>' + esc(d.title || 'Title') + '</b>' + (d.detail ? '<span>' + esc(d.detail) + '</span>' : '') + '</div>'; }
  function readForm() { var f = $('#xPForm'), d = P.draft; ['alt', 'title', 'detail', 'link', 'url', 'from', 'until'].forEach(function (n) { if (f.elements[n]) d[n] = f.elements[n].value; }); d.show = f.elements.show.checked; }
  function setImage(file) {
    if (!IS_SUPER || !file) return;
    if (!/^image\/(jpeg|png)$/.test(file.type)) { P.errs.image = 'Use a JPG or PNG image.'; pDraw(); return; }
    if (file.size > 2 * 1024 * 1024) { P.errs.image = 'This image is larger than 2 MB.'; pDraw(); return; }
    var rd = new FileReader(); rd.onload = function () { readForm(); P.draft.image = rd.result; if (!P.draft.alt) P.draft.alt = ''; delete P.errs.image; pDraw(); }; rd.readAsDataURL(file);
  }

  /* ══════════ 이벤트 ══════════ */
  function click(e) {
    if (e.target.id === 'xFile') return;
    if (e.target.closest('#xDrop')) { if (IS_SUPER) $('#xFile').click(); return; }
    var t = e.target.closest('[data-x]'); if (!t) return; var x = t.getAttribute('data-x'), v = t.getAttribute('data-v');
    switch (x) {
      case 'mtab': M.tab = v; M.page = 1; memDraw(); break;
      case 'mper': M.per = +v; M.page = 1; memDraw(); break;
      case 'mpg': var n = M.page; M.page = v === '-1' ? n - 1 : v === '+1' ? n + 1 : +v; memDraw(); break;
      case 'mrow': if (e.target.closest('input,button,select')) break; M.sel = t.getAttribute('data-id'); memDraw(); break;
      case 'mclear': M.chk = {}; memDraw(); break;
      case 'mbulk': var ids = Object.keys(M.chk).filter(function (k) { return M.chk[k]; }); memDo(ids, v, null, function (r) { return r.done + (v === 'approve' ? ' member(s) approved.' : ' member(s) declined.'); }); break;
      case 'mact': memDo([M.sel], v, null, function () { return { approve: 'Member approved.', decline: 'Member declined.', deactivate: 'Member deactivated.', reactivate: 'Member reactivated.' }[v]; }); break;
      case 'rsel': RF.sel = t.getAttribute('data-id'); rfList(); break;
      case 'ltab': L.tab = v; lDraw(); break;
      case 'lclear': L.chk = {}; lDraw(); break;
      case 'lassign':
        var ids2 = Object.keys(L.chk).filter(function (k) { return L.chk[k]; }), to = $('#xLTo').value; if (!to) { toast('Choose a referrer to assign.'); break; }
        lResult(A.assignReferrer({ ids: ids2, to: to }), function (r) { return r.changed + ' dealer(s) assigned.'; }); break;
      case 'lremove': lResult(A.assignReferrer({ ids: Object.keys(L.chk).filter(function (k) { return L.chk[k]; }), to: null }), function (r) { return 'Referrer removed from ' + r.changed + ' dealer(s).'; }); break;
      case 'lissue': var ir = A.issueCode({ referrer: t.getAttribute('data-id') }); if (!ir.ok) { toast(ir.message); if (ir.error === 'FORBIDDEN') UI.render(); } else { toast('Code ' + ir.code + ' issued. Added to the audit log.'); lDraw(); } break;
      case 'hmove': hMove(false); break;
      case 'hconfirm': hMove(true); break;
      case 'hcancel': $('#xHMsg').innerHTML = ''; break;
      case 'pdiscard': pStart(); P.errs = {}; pDraw(); toast('Changes discarded.'); break;
      case 'preuse': var past = A.promoGet().past[+t.getAttribute('data-i')]; readForm(); P.draft.title = past.title; P.draft.from = past.from; P.draft.until = past.until; P.draft.detail = ''; P.errs = {}; pDraw(); toast('Loaded “' + past.title + '” into the form. Check the image and dates, then save.'); break;
    }
  }
  function lResult(r, msg) { if (!r.ok) { toast(r.message || 'Could not save.'); if (r.error === 'FORBIDDEN') UI.render(); return; } toast(msg(r) + ' Added to the audit log.'); L.chk = {}; lDraw(); }
  function hMove(confirmed) {
    var from = $('#xHFrom').value, to = $('#xHTo').value, box = $('#xHMsg'); L.from = from; L.hto = to;
    if (!from || !to) { box.className = 'msg err'; box.textContent = 'Choose both referrers.'; return; }
    if (from === to) { box.className = 'msg err'; box.textContent = 'Choose two different referrers.'; return; }
    var a = A.referrer(from), b = A.referrer(to);
    if (!confirmed) { box.className = 'msg x-conf'; box.innerHTML = 'Move all ' + a.dealers + ' dealers from <b>' + esc(a.name) + '</b> to <b>' + esc(b.name) + '</b>? <button type="button" class="btn sm pri" data-x="hconfirm">Confirm move</button> <button type="button" class="btn sm" data-x="hcancel">Cancel</button>'; return; }
    var r = A.handover({ from: from, to: to }); box.innerHTML = '';
    if (!r.ok) { box.className = 'msg err'; box.textContent = r.message; if (r.error === 'FORBIDDEN') UI.render(); return; }
    box.className = 'msg ok'; box.textContent = r.moved + ' dealers moved from ' + a.name + ' to ' + b.name + '. Added to the audit log.'; L.from = ''; L.hto = ''; lDraw(); toast('Dealers moved.');
  }
  function input(e) {
    var t = e.target;
    if (t.id === 'xMemQ') { M.q = t.value; M.page = 1; memDraw(); $('#xMemQ').value = M.q; var q = $('#xMemQ'); q.focus(); q.setSelectionRange(M.q.length, M.q.length); }
    else if (t.id === 'xRfQ') { RF.q = t.value; rfList(); var r = $('#xRfQ'); r.focus(); r.setSelectionRange(RF.q.length, RF.q.length); }
    else if (t.id === 'xLQ') { L.q = t.value; lDraw(); var l = $('#xLQ'); l.focus(); l.setSelectionRange(L.q.length, L.q.length); }
    else if (t.closest && t.closest('#xPForm') && t.type !== 'file') {
      readForm(); if (t.name === 'title') { var tl = $('#xTl'); if (tl) { tl.className = 'fe'; tl.textContent = (40 - P.draft.title.length) + ' characters left'; } } if (t.name !== 'link' && t.name !== 'from' && t.name !== 'until') pPrev();
    }
  }
  function change(e) {
    var t = e.target, x = t.getAttribute && t.getAttribute('data-x');
    if (t.id === 'xMemWho') { M.who = t.value; M.page = 1; memDraw(); return; }
    if (x === 'mchk') { M.chk[t.getAttribute('data-id')] = t.checked; memDraw(); return; }
    if (x === 'mall') { memList().slice((M.page - 1) * M.per, M.page * M.per).forEach(function (m) { M.chk[m.id] = t.checked; }); memDraw(); return; }
    if (x === 'mtier') { memDo([M.sel], 'tier', t.value, function () { return 'Tier changed to ' + t.value + '.'; }) || memDraw(); return; }
    if (x === 'mrole') { memDo([M.sel], 'role', t.value, function () { return 'Role changed to ' + t.value + '.'; }) || memDraw(); return; }
    if (x === 'mbtier' && t.value) { var i1 = Object.keys(M.chk).filter(function (k) { return M.chk[k]; }); memDo(i1, 'tier', t.value, function (r) { return 'Tier changed for ' + r.done + ' member(s).'; }) || memDraw(); return; }
    if (x === 'mbrole' && t.value) { var i2 = Object.keys(M.chk).filter(function (k) { return M.chk[k]; }); memDo(i2, 'role', t.value, function (r) { return 'Role changed for ' + r.done + ' member(s).'; }) || memDraw(); return; }
    if (x === 'lchk') { L.chk[t.getAttribute('data-id')] = t.checked; lDraw(); return; }
    if (x === 'lall') { var vis = $$('#xLTbl [data-x=lchk]'); vis.forEach(function (c) { L.chk[c.getAttribute('data-id')] = t.checked; }); lDraw(); return; }
    if (t.id === 'xLTo') { L.to = t.value; return; }
    if (t.id === 'xHFrom') { L.from = t.value; return; } if (t.id === 'xHTo') { L.hto = t.value; return; }
    if (t.id === 'xFile') { setImage(t.files && t.files[0]); return; }
    if (t.closest && t.closest('#xPForm')) { readForm(); if (t.name === 'link') pDraw(); else pPrev(); }
  }
  function submit(e) {
    var f = e.target.closest('#xPForm'); if (!f) return; e.preventDefault(); readForm();
    var r = A.promoSave({ banner: P.draft }); var msg = $('#xPMsg');
    if (!r.ok) { P.errs = r.fields || {}; pDraw(); var m2 = $('#xPMsg'); m2.className = 'msg err'; m2.textContent = r.message || 'Could not save.'; if (r.error === 'FORBIDDEN') UI.render(); return; }
    P.errs = {}; pStart(); pDraw(); toast('Banner saved. Dealers see it on their dashboard. Added to the audit log.');
  }
  function drag(e) { var d = e.target.closest && e.target.closest('#xDrop'); if (!d) return; e.preventDefault(); if (e.type === 'dragover') d.classList.add('over'); else d.classList.remove('over'); if (e.type === 'drop' && e.dataTransfer && e.dataTransfer.files[0]) setImage(e.dataTransfer.files[0]); }
  function keydown(e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.id === 'xDrop') { e.preventDefault(); if (IS_SUPER) $('#xFile').click(); } if (e.key === 'Enter' && e.target.matches && e.target.matches('tr[data-x=mrow]')) { M.sel = e.target.getAttribute('data-id'); memDraw(); } }

  return {
    nav: [['members', 'Members', 'ADMIN'], ['referrers', 'Referrers', 'ADMIN'], ['links', 'Referral links', 'ADMIN'], ['promo', 'Promo banner', 'ADMIN']],
    title: { members: 'Members', referrers: 'Referrers', links: 'Referral links', promo: 'Promo banner' },
    sub: { members: '', referrers: 'Sales brought in by each referral code.', links: 'Who referred whom. Assign, remove or hand over in one place.', promo: 'The one promotion every dealer sees on their dashboard.' },
    pages: { members: pMembers, referrers: pReferrers, links: pLinks, promo: pPromo },
    after: function (page) { if (page === 'members') memDraw(); else if (page === 'referrers') rfList(); else if (page === 'links') lDraw(); else if (page === 'promo') pDraw(); },
    click: click, input: input, change: change, submit: submit, drag: drag, keydown: keydown
  };
};
