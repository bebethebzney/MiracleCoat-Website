/* ═════ Admin / Super Admin 콘솔 화면 (V322) — MOCK ═════
 * 서버·DB 없음. 데이터와 권한 확인은 assets/admin-data.js(가짜 서버 계층)가 맡고, 이 파일은 화면만 그립니다.
 * 화면의 모든 문구는 영문입니다(요청 사항). 서버가 필요한 기능에는 "Needs server" 표시를 붙였습니다. */
(function () {
  'use strict';
  var A = window.MCAdminAPI, G = window.MCDealer || {}, D = window.MCD || {}, root = document.getElementById('adApp');
  var PUBLIC = G.publicHome || 'V322miraclecoat-integrated-preview.html';
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function money(n, d) { var v = Number(n); return (v < 0 ? '−' : '') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: d ? 2 : 0, maximumFractionDigits: d ? 2 : 0 }); }
  function when(iso) { var d = new Date(iso); return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  var ROLE = A.role(), IS_SUPER = ROLE === 'superadmin';
  var ROLE_NAME = { admin: 'Admin', superadmin: 'Super Admin' };

  var ICON = {
    dash: '<path d="M4 13h7V4H4v9Zm9 7h7V11h-7v9ZM4 20h7v-5H4v5Zm9-11h7V4h-7v5Z"/>', orders: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6"/>',
    inv: '<path d="M3 8l9-5 9 5v8l-9 5-9-5V8Z"/><path d="M3 8l9 5 9-5M12 13v8"/>', claims: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z"/><path d="M9 12l2 2 4-4"/>',
    cust: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.500-6s6.500 2 7.500 6"/>', audit: '<path d="M5 4h14v16H5V4Z"/><path d="M8 9h8M8 13h8M8 17h5"/>',
    roles: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/>', lock: '<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
  };
  function ic(n) { return '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + '</svg>'; }

  /* ── 접근 불가 / 로그아웃 상태 ── */
  if (!ROLE) {
    root.innerHTML = '<main class="forbid"><div class="fcard"><div class="code">403</div><h1>Admin only</h1><p>This area is for MiracleCoat administrators. Your account can’t open it.</p><div class="fa"><a class="btn" href="' + (G.home ? G.home(G.role) : 'V322dealer-home.html') + '">Back to dealer home</a><a class="btn ghost" href="' + PUBLIC + '">Home</a></div><p class="fn">Mock screen: in production the server answers 403 before any admin page or data is sent.</p></div></main>';
    return;
  }

  var EXT = (window.MCAdminExt || function () { return { pages: {}, click: function () {}, input: function () {}, change: function () {}, submit: function () {}, drag: function () {}, keydown: function () {}, after: function () {} }; })({
    A: A, esc: esc, badge: badge, toast: toast, IS_SUPER: IS_SUPER, ROLE_NAME: ROLE_NAME, ROLE: ROLE, render: function () { render(); } });
  /* V322: 시연 영상 구조 — 사이드바 그룹(ADMIN: Members·Referrers·Referral links·Promo banner) + 기존 화면 전부 유지 */
  var NAV = [
    ['dashboard', 'Dashboard', 'dash', 'Overview'],
    ['members', 'Members', 'cust', 'Admin'], ['referrers', 'Referrers', 'cust', 'Admin'], ['links', 'Referral links', 'cust', 'Admin'], ['promo', 'Promo banner', 'home', 'Admin'],
    ['orders', 'Orders', 'orders', 'Operations'], ['inventory', 'Inventory', 'inv', 'Operations'], ['claims', 'Claims review', 'claims', 'Operations'],
    ['customers', 'Customers', 'cust', 'Customers'], ['audit', 'Audit log', 'audit', 'Super Admin'], ['roles', 'Roles & permissions', 'roles', 'Access']
  ];
  var TITLE = { dashboard: 'Dashboard', members: 'Members', referrers: 'Referrers', links: 'Referral links', promo: 'Promo banner', orders: 'Orders', inventory: 'Inventory', claims: 'Claims review', customers: 'Customers', audit: 'Audit log', roles: 'Roles & permissions' };
  var SUB = { dashboard: 'Overview of this admin console.', members: '', referrers: 'Sales brought in by each referral code.', links: 'Who referred whom. Assign, remove or hand over in one place.', promo: 'The one promotion every dealer sees on their dashboard.', orders: 'Orders from all customers.', inventory: 'Stock reserved by open orders.', claims: 'Warranty and defect claims waiting for review.', customers: 'Customer accounts and what can be changed on each.', audit: 'Every change and every denied attempt in this session.', roles: 'What Admin and Super Admin can do.' };

  function route() { var h = (location.hash || '#dashboard').replace(/^#/, '').split('/'); return { page: h[0] || 'dashboard', id: h[1] || null, tab: h[2] || null }; }
  function go(h) { if (location.hash === h) render(); else location.hash = h; }

  var toastT;
  function toast(m) { var t = $('#adToast'); t.textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('on'); }, 3600); }

  function shell() {
    var group = '', nav = NAV.map(function (n) {
      var h = n[3] !== group ? '<div class="sg">' + n[3] + '</div>' : ''; group = n[3];
      var lock = n[0] === 'audit' && !IS_SUPER ? ' lk' : '';
      return h + '<a class="si' + lock + '" href="#' + n[0] + '" data-nav="' + n[0] + '"><i class="dot" aria-hidden="true"></i><span>' + n[1] + '</span>' + (lock ? '<em>Super Admin only</em>' : '') + '</a>';
    }).join('');
    var ini = String(A.actor().name || '?').split(/\s+/).map(function (w) { return w.charAt(0); }).join('').slice(0, 2).toUpperCase();
    root.innerHTML = '<a class="skip" href="#view">Skip to content</a>' +
      '<aside class="sb" id="sb" aria-label="Admin navigation"><div class="sb-top"><a class="sb-logo" href="#dashboard" aria-label="MiracleCoat admin"><img src="media/miraclecoat-logo-2.png" alt="MiracleCoat"></a><span class="sb-tag">Admin</span></div>' +
      '<nav class="sb-nav"><a class="si home" href="' + PUBLIC + '"><span>Home</span></a>' + nav + '</nav>' +
      '<div class="sb-foot"><div class="me"><b>' + esc(A.actor().name) + '</b><span class="role r-' + ROLE + '">' + ROLE_NAME[ROLE] + '</span></div><button type="button" class="out" id="adOut">Log out</button></div></aside>' +
      '<div class="scrim" id="adScrim" hidden></div>' +
      '<div class="mw"><header class="top"><button type="button" class="bg" id="adBg" aria-label="Open menu" aria-expanded="false" aria-controls="sb"><i></i><i></i></button>' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="#dashboard">Admin</a><span aria-hidden="true">/</span><span id="adCrumb" aria-current="page">Dashboard</span></nav>' +
      '<span class="role r-' + ROLE + '">' + ROLE_NAME[ROLE] + '</span><span class="avatar" aria-hidden="true">' + esc(ini) + '</span></header>' +
      '<div class="mock" role="note"><b>MOCK</b><span>No server or database is connected. Changes are kept only in this browser tab and disappear when you log out. Permission checks here only simulate the server.</span></div>' +
      '<main id="view" tabindex="-1"><div class="ph"><h1 id="adTitle">Dashboard</h1><p id="adSub" class="ph-sub"></p></div><div id="adBody"></div></main></div><div class="toast" id="adToast" role="status" aria-live="polite"></div>';
    $('#adOut').addEventListener('click', function () { A.reset(); G.logout(); });
    var sb = $('#sb'), bg = $('#adBg'), sc = $('#adScrim');
    function side(o) { sb.classList.toggle('open', o); sc.hidden = !o; bg.setAttribute('aria-expanded', o); }
    bg.addEventListener('click', function () { side(!sb.classList.contains('open')); }); sc.addEventListener('click', function () { side(false); });
    sb.addEventListener('click', function (e) { if (e.target.closest('a.si')) side(false); });
    root.addEventListener('click', onClick); root.addEventListener('submit', onSubmit); root.addEventListener('input', onInput);
    root.addEventListener('click', EXT.click); root.addEventListener('input', EXT.input); root.addEventListener('change', EXT.change); root.addEventListener('submit', EXT.submit);
    root.addEventListener('dragover', EXT.drag); root.addEventListener('dragleave', EXT.drag); root.addEventListener('drop', EXT.drag); root.addEventListener('keydown', EXT.keydown);
  }

  /* ── 공통 조각 ── */
  function badge(t, c) { return '<span class="b b-' + (c || 'gray') + '">' + esc(t) + '</span>'; }
  function stCls(s) { return { Processing: 'amber', Shipped: 'blue', Delivered: 'green' }[s] || 'gray'; }
  function needs(t) { return '<span class="need" title="This needs a real server or database">Needs server</span>' + (t ? '' : ''); }
  function locked(what) { return '<div class="lockp" role="note">' + ic('lock') + '<div><b>Super Admin only</b><p>Your role (' + ROLE_NAME[ROLE] + ') can view this customer but can’t ' + esc(what) + '. The server must refuse this request too, not only the screen.</p></div></div>'; }
  function allOrders() { var r = []; A.customers().forEach(function (c) { c.orders.forEach(function (o) { r.push({ c: c, o: o }); }); }); return r; }
  function lineText(o, li) { var l = o.lines[li]; return A.pname(l.pid) + (l.sub ? ' · ' + l.sub : ''); }
  function reserved() {
    var m = {}; allOrders().forEach(function (x) { if (x.o.status === 'Processing') x.o.lines.forEach(function (l, i) { m[l.pid] = (m[l.pid] || 0) + A.curQty(x.o, i); }); }); return m;
  }
  function openCount() { return allOrders().filter(function (x) { return x.o.status === 'Processing'; }).length; }

  /* ── 페이지 ── */
  function pDashboard() {
    var st = A.state(), cl = A.claims();
    return '<section class="cards">' +
      '<div class="card k"><span>Open orders</span><b>' + openCount() + '</b><small>Status: Processing</small></div>' +
      '<div class="card k"><span>Claims in queue</span><b>' + cl.length + '</b><small>Sample data</small></div>' +
      '<div class="card k"><span>Customers</span><b>' + A.customers().length + '</b><small>Test accounts only</small></div>' +
      '<div class="card k"><span>Changes this session</span><b>' + st.audit.filter(function (x) { return x.result === 'success'; }).length + '</b><small>' + (IS_SUPER ? 'See Audit log' : 'Super Admin can make changes') + '</small></div></section>' +
      '<section class="card"><h2>What works in this mockup</h2><table class="tbl"><thead><tr><th>Area</th><th>In this mockup</th><th>Needed for production</th></tr></thead><tbody>' +
      '<tr><td>Admin / Super Admin screens</td><td>' + badge('Mock UI', 'amber') + ' Navigation, lists, forms, validation, confirmations</td><td>Real accounts, role checks on the server for every request</td></tr>' +
      '<tr><td>Quantity, address, password, referral changes</td><td>' + badge('Mock', 'amber') + ' Saved in this tab only, with audit entries</td><td>Database writes in one transaction, inventory sync, email service</td></tr>' +
      '<tr><td>Audit log</td><td>' + badge('Mock', 'amber') + ' Session-only list</td><td>Append-only server log that admins cannot edit</td></tr></tbody></table></section>';
  }
  function pOrders() {
    var rows = allOrders().map(function (x) {
      var adj = x.o.lines.some(function (l, i) { return A.state().adjustments.some(function (a) { return a.order === x.o.id && a.line === i; }); });
      var tot = x.o.lines.reduce(function (s, l, i) { return s + A.curQty(x.o, i) * (l.amt / l.q); }, 0);
      return '<tr><td data-l="Order"><a href="#customers/' + x.c.id + '/quantities"><b>#' + x.o.id + '</b></a></td><td data-l="Customer">' + esc(x.c.shop) + ' · ' + esc(x.c.name) + '</td><td data-l="Placed">' + esc(x.o.placed) + '</td><td data-l="Items">' + esc(x.o.items) + (adj ? ' ' + badge('Adjusted', 'amber') : '') + '</td><td data-l="Status">' + badge(x.o.status, stCls(x.o.status)) + '</td><td data-l="Total" class="r">' + (adj ? money(tot, 1) + '<small> lines only</small>' : money(x.o.total, 2)) + '</td></tr>';
    }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>Order</th><th>Customer</th><th>Placed</th><th>Items</th><th>Status</th><th class="r">Total</th></tr></thead><tbody>' + (rows || '<tr><td colspan="6" class="empty">No orders.</td></tr>') + '</tbody></table></section>' +
      '<p class="hint">Sample orders from the two test accounts. Order edits are made from <a href="#customers">Customers</a> (Super Admin only). ' + needs() + '</p>';
  }
  function pInventory() {
    var r = reserved(), prods = (D.products || []);
    var rows = prods.map(function (p) { return '<tr><td data-l="Product"><b>' + esc(p.name) + '</b><small>' + esc(p.spec || '') + '</small></td><td data-l="Reserved (open orders)" class="r">' + (r[p.id] || 0) + '</td><td data-l="On hand" class="r muted">Not connected</td></tr>'; }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>Product</th><th class="r">Reserved on open orders</th><th class="r">On hand</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
      '<p class="hint">“Reserved” is calculated from open orders and includes quantity adjustments. Stock on hand, receiving and availability checks need an inventory system. ' + needs() + '</p>';
  }
  function pClaims() {
    var rows = A.claims().map(function (c) { return '<tr><td data-l="Ref"><b>' + esc(c.ref) + '</b><small>' + esc(c.type) + '</small></td><td data-l="Shop">' + esc(c.shop) + '<small>' + esc(c.tier) + '</small></td><td data-l="Age">' + esc(c.age) + '</td><td data-l="Status">' + (c.status ? badge(c.status, c.status === 'In review' ? 'amber' : c.status === 'Info needed' ? 'pink' : 'blue') : '<span class="muted">—</span>') + '</td></tr>'; }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>Ref</th><th>Shop</th><th>Age</th><th>Status</th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
      '<p class="hint">Read-only list. Review actions (approve, decline, request info) are not defined yet (TBC). The earlier single-page view is still available: <a href="V322dealer-admin-claims.html">Claims review (previous view)</a>.</p>';
  }
  function pCustomers() {
    var rows = A.customers().map(function (c) {
      return '<tr><td data-l="Customer"><a href="#customers/' + c.id + '"><b>' + esc(c.shop) + '</b></a><small>' + esc(c.name) + ' · ' + c.id + '</small></td><td data-l="Tier">' + esc(c.tier) + '</td><td data-l="Member no.">' + esc(c.member || '—') + '</td><td data-l="Orders" class="r">' + c.orders.length + '</td><td data-l=""><a class="btn sm" href="#customers/' + c.id + '">' + (IS_SUPER ? 'Manage' : 'View') + '</a></td></tr>';
    }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>Customer</th><th>Tier</th><th>Member no.</th><th class="r">Orders</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></section>' +
      '<p class="hint">' + (IS_SUPER ? 'You can change quantity, address, password and referral code for each customer.' : 'Admin can view customers. Changes to customer data are Super Admin only.') + '</p>';
  }

  var TABS = [['overview', 'Overview'], ['quantities', 'Quantities'], ['address', 'Address'], ['password', 'Password'], ['referral', 'Referral code']];
  function pCustomer(id, tab) {
    var c = A.customer(id); if (!c) return '<section class="card"><h2>Customer not found</h2><p><a href="#customers">Back to customers</a></p></section>';
    tab = TABS.some(function (t) { return t[0] === tab; }) ? tab : 'overview';
    var tabs = TABS.map(function (t) { var sup = t[0] !== 'overview'; return '<a role="tab" class="tab" aria-selected="' + (t[0] === tab) + '" href="#customers/' + c.id + '/' + t[0] + '">' + t[1] + (sup && !IS_SUPER ? ' ' + ic('lock') : '') + '</a>'; }).join('');
    var body = { overview: tOverview, quantities: tQty, address: tAddr, password: tPwd, referral: tRef }[tab](c);
    return '<p class="crumb"><a href="#customers">Customers</a> / ' + esc(c.shop) + '</p><section class="card chead"><div><h2>' + esc(c.shop) + '</h2><p>' + esc(c.name) + ' · ' + c.id + ' · ' + esc(c.tier) + ' tier</p></div>' + badge(IS_SUPER ? 'You can edit' : 'View only', IS_SUPER ? 'green' : 'gray') + '</section>' +
      '<div class="tabs" role="tablist" aria-label="Customer sections">' + tabs + '</div><div class="tp" role="tabpanel">' + body + '</div>';
  }
  function tOverview(c) {
    var a = (A.state().addresses[c.id] || [])[0], rf = A.state().referral[c.id];
    return '<section class="card"><h3>Account</h3><dl class="kv"><div><dt>Customer ID</dt><dd>' + c.id + '</dd></div><div><dt>Member no.</dt><dd>' + esc(c.member || '—') + '</dd></div><div><dt>Customer since</dt><dd>' + esc(c.since) + '</dd></div><div><dt>Orders</dt><dd>' + c.orders.length + '</dd></div>' +
      '<div><dt>Address</dt><dd>' + (a ? esc(a.address.line1 + ', ' + a.address.city + ', ' + a.address.state + ' ' + a.address.zip) : '<span class="muted">Not on file in the mock data</span>') + '</dd></div><div><dt>Referral code</dt><dd>' + (rf ? '<code>' + esc(rf.code) + '</code>' : '<span class="muted">None</span>') + '</dd></div></dl></section>' +
      '<p class="hint">Email, phone and payment details are not part of the mock data.</p>';
  }
  function tQty(c) {
    var adjs = A.state().adjustments.filter(function (a) { return a.customer === c.id; });
    var blocks = c.orders.map(function (o) {
      var open = o.status === 'Processing';
      var rows = o.lines.map(function (l, i) {
        var cur = A.curQty(o, i), ch = cur !== l.q;
        return '<tr><td data-l="Product">' + esc(lineText(o, i)) + '</td><td data-l="Ordered" class="r">' + l.q + '</td><td data-l="Current" class="r">' + (ch ? '<b>' + cur + '</b>' : cur) + '</td><td data-l="Unit" class="r">' + money(l.amt / l.q, 2) + '</td><td data-l="">' +
          (IS_SUPER ? (open ? '<button type="button" class="btn sm" data-qty="' + o.id + ':' + i + '">Adjust</button>' : '<span class="muted">Locked</span>') : '') + '</td></tr>';
      }).join('');
      return '<section class="card tw"><div class="oh"><h3>Order #' + o.id + '</h3>' + badge(o.status, stCls(o.status)) + '<span class="muted">' + esc(o.placed) + '</span></div><table class="tbl tq"><thead><tr><th>Product</th><th class="r">Ordered</th><th class="r">Current</th><th class="r">Unit price</th><th></th></tr></thead><tbody>' + rows + '</tbody></table>' +
        (!open ? '<p class="hint in">This order has ' + o.status.toLowerCase() + '. Quantities can’t be edited; use a return or credit memo. ' + needs() + '</p>' : '') + '</section>';
    }).join('') || '<section class="card"><p class="muted">This customer has no orders.</p></section>';
    var hist = adjs.length ? '<section class="card tw"><h3>Adjustment history</h3><table class="tbl"><thead><tr><th>When</th><th>Order</th><th>Change</th><th class="r">Amount</th><th>Reason</th><th>By</th></tr></thead><tbody>' + adjs.map(function (a) {
      return '<tr><td data-l="When">' + when(a.at) + '</td><td data-l="Order">#' + a.order + '</td><td data-l="Change">' + esc(A.pname(a.product)) + ': ' + a.from + ' → ' + a.to + '</td><td data-l="Amount" class="r">' + money(a.amountDelta, 2) + '</td><td data-l="Reason">' + esc(a.reason) + '</td><td data-l="By">' + esc(a.by) + '</td></tr>'; }).join('') + '</tbody></table></section>' : '';
    return (IS_SUPER ? '<section class="card note"><b>How quantity changes work</b><p>The original order is never overwritten. A change is saved as an adjustment record with a reason and your name, the order’s current quantity is the original plus adjustments, and reserved stock moves by the same amount. Only orders that have not shipped can be changed.</p></section><div id="qtyForm"></div>' : locked('change purchased quantities')) + blocks + hist +
      '<p class="hint">Shipping, tax and payment recalculation, and checking available stock before raising a quantity, need the order and inventory systems. ' + needs() + '</p>';
  }
  function qtyForm(cid, oid, li) {
    var c = A.customer(cid), o = c.orders.filter(function (x) { return x.id === oid; })[0], l = o.lines[li], cur = A.curQty(o, li);
    return '<section class="card form" id="qtyCard"><h3>Adjust quantity · Order #' + oid + '</h3><p class="muted">' + esc(lineText(o, li)) + ' · current ' + cur + ' · unit ' + money(l.amt / l.q, 2) + '</p>' +
      '<form data-form="qty" data-c="' + cid + '" data-o="' + oid + '" data-l="' + li + '" novalidate><label class="f"><span>New quantity</span><input name="to" type="number" min="1" max="999" step="1" value="' + cur + '" inputmode="numeric" required></label>' +
      '<div class="impact" id="qtyImpact" aria-live="polite"></div>' +
      '<label class="f"><span>Reason (required)</span><textarea name="reason" rows="3" maxlength="300" placeholder="Why is this changing? Reference the customer request or ticket."></textarea></label>' +
      '<label class="chk"><input type="checkbox" name="ok"><span>I understand this creates an adjustment record and changes reserved stock. It does not edit the original order.</span></label>' +
      '<div class="msg" role="alert"></div><div class="fa"><button class="btn pri" type="submit">Save adjustment</button><button class="btn ghost" type="button" data-cancel="qty">Cancel</button></div></form></section>';
  }
  function addrOf(c) { return (A.state().addresses[c.id] || []); }
  function tAddr(c) {
    var h = addrOf(c), cur = h[0];
    var curHtml = cur ? '<p class="addr">' + esc(cur.address.name) + '<br>' + esc(cur.address.line1) + (cur.address.line2 ? '<br>' + esc(cur.address.line2) : '') + '<br>' + esc(cur.address.city) + ', ' + esc(cur.address.state) + ' ' + esc(cur.address.zip) + '</p>' : '<p class="muted">No address is stored in the mock data for this customer.</p>';
    var hist = h.length ? '<section class="card tw"><h3>Address history</h3><table class="tbl"><thead><tr><th>Status</th><th>Address</th><th>Changed</th><th>Reason</th></tr></thead><tbody>' + h.map(function (x, i) {
      return '<tr><td data-l="Status">' + badge(i === 0 ? 'Current' : 'Previous', i === 0 ? 'green' : 'gray') + '</td><td data-l="Address">' + esc(x.address.name + ', ' + x.address.line1 + (x.address.line2 ? ' ' + x.address.line2 : '') + ', ' + x.address.city + ', ' + x.address.state + ' ' + x.address.zip) + '</td><td data-l="Changed">' + when(x.at) + '<small>' + esc(x.by) + '</small></td><td data-l="Reason">' + esc(x.reason) + '</td></tr>'; }).join('') + '</tbody></table></section>' : '';
    var f = !IS_SUPER ? locked('change the customer’s address') : '<section class="card form"><h3>Change address</h3><p class="muted">The old address is kept in the history. <b>Orders already placed keep the shipping address they were placed with</b>; they are not changed.</p>' +
      '<form data-form="addr" data-c="' + c.id + '" novalidate><div class="g2"><label class="f"><span>Recipient / shop name</span><input name="name" autocomplete="off" value="' + esc(cur ? cur.address.name : '') + '"><small class="fe" data-e="name"></small></label>' +
      '<label class="f"><span>Street address</span><input name="line1" autocomplete="off" value="' + esc(cur ? cur.address.line1 : '') + '"><small class="fe" data-e="line1"></small></label>' +
      '<label class="f"><span>Apt, suite (optional)</span><input name="line2" autocomplete="off" value="' + esc(cur ? cur.address.line2 : '') + '"></label>' +
      '<label class="f"><span>City</span><input name="city" autocomplete="off" value="' + esc(cur ? cur.address.city : '') + '"><small class="fe" data-e="city"></small></label>' +
      '<label class="f"><span>State (2 letters)</span><input name="state" maxlength="2" autocomplete="off" value="' + esc(cur ? cur.address.state : '') + '"><small class="fe" data-e="state"></small></label>' +
      '<label class="f"><span>ZIP</span><input name="zip" inputmode="numeric" autocomplete="off" value="' + esc(cur ? cur.address.zip : '') + '"><small class="fe" data-e="zip"></small></label></div>' +
      '<label class="f"><span>Reason (required)</span><textarea name="reason" rows="2" maxlength="300" placeholder="For example: customer moved, confirmed by phone on file."></textarea></label><div class="msg" role="alert"></div><div class="fa"><button class="btn pri" type="submit">Save new address</button></div></form></section>';
    return '<section class="card"><h3>Current address</h3>' + curHtml + '</section>' + f + hist + '<p class="hint">Address validation (USPS / carrier check) and sending a confirmation to the customer need a server. ' + needs() + '</p>';
  }
  function tPwd(c) {
    var rs = A.state().resets.filter(function (r) { return r.customer === c.id; });
    var f = !IS_SUPER ? locked('reset the customer’s password') : '<section class="card form"><h3>Send a password reset</h3><p class="muted">You never see, type or store the customer’s password. This sends the customer a one-time link (valid 30 minutes) to choose a new one.</p>' +
      '<form data-form="pwd" data-c="' + c.id + '" novalidate><label class="f"><span>Reason (required)</span><textarea name="reason" rows="2" maxlength="300" placeholder="For example: customer locked out, identity verified by phone."></textarea></label>' +
      '<label class="chk"><input type="checkbox" name="signOutAll"><span>Also sign the customer out everywhere</span></label>' +
      '<label class="f"><span>Type RESET to confirm</span><input name="confirm" autocomplete="off" placeholder="RESET"></label><div class="msg" role="alert"></div><div class="fa"><button class="btn pri" type="submit">Send reset link</button></div></form></section>';
    var hist = rs.length ? '<section class="card tw"><h3>Reset requests</h3><table class="tbl"><thead><tr><th>Request</th><th>When</th><th>By</th><th>Delivery</th></tr></thead><tbody>' + rs.map(function (r) { return '<tr><td data-l="Request"><b>' + r.id + '</b>' + (r.signOutAll ? '<small>Sign out everywhere</small>' : '') + '</td><td data-l="When">' + when(r.at) + '</td><td data-l="By">' + esc(r.by) + '</td><td data-l="Delivery">' + badge('Not sent (mock)', 'amber') + '</td></tr>'; }).join('') + '</tbody></table></section>' : '';
    return f + hist + '<p class="hint">Production requirements: a single-use token stored only as a hash, expiry, rate limits, the email service, and signing out existing sessions. ' + needs() + '</p>';
  }
  function tRef(c) {
    var cur = A.state().referral[c.id];
    var f = !IS_SUPER ? locked('set the customer’s referral code') : '<section class="card form"><h3>' + (cur ? 'Change referral code' : 'Set referral code') + '</h3><p class="muted">Rules: 4–12 letters or numbers, saved in capitals, unique across customers. Existing referral relationships and earned rewards stay linked to the customer; they are not touched.</p>' +
      '<form data-form="ref" data-c="' + c.id + '" novalidate><label class="f"><span>Code</span><input name="code" maxlength="12" autocomplete="off" spellcheck="false" style="text-transform:uppercase" value=""><small class="fe" id="refChk" aria-live="polite"></small></label>' +
      '<label class="f"><span>Reason (required)</span><textarea name="reason" rows="2" maxlength="300" placeholder="Why is this code being set or changed?"></textarea></label><div class="msg" role="alert"></div><div class="fa"><button class="btn pri" type="submit">' + (cur ? 'Change code' : 'Set code') + '</button></div></form></section>';
    return '<section class="card"><h3>Current code</h3>' + (cur ? '<p><code class="big">' + esc(cur.code) + '</code></p>' + (cur.history.length ? '<p class="muted">Retired: ' + cur.history.map(function (h) { return '<code>' + esc(h.code) + '</code>'; }).join(', ') + '. Whether an old code keeps working for referrals is a business decision (TBC).</p>' : '') : '<p class="muted">No referral code is set.</p>') + '</section>' + f +
      '<p class="hint">Referral and reward data does not exist in the mock data, so nothing is shown for referred customers or earned rewards. ' + needs() + '</p>';
  }
  function pAudit() {
    var r = A.audit();
    if (!r.ok) return '<section class="card">' + locked('read the audit log') + '</section>';
    var rows = r.rows.map(function (x) {
      var d = x.detail ? ('before' in x.detail || 'after' in x.detail ? '<code>' + esc(JSON.stringify(x.detail.before == null ? '—' : x.detail.before)) + '</code> → <code>' + esc(JSON.stringify(x.detail.after == null ? '—' : x.detail.after)) + '</code>' + (x.detail.reason ? '<small>Reason: ' + esc(x.detail.reason) + '</small>' : '') : esc(x.detail.reason || x.detail.note || '')) : '';
      return '<tr><td data-l="When">' + when(x.at) + '</td><td data-l="Actor">' + esc(x.actor) + '<small>' + (ROLE_NAME[x.role] || x.role) + '</small></td><td data-l="Action">' + esc(A.label[x.action] || x.action) + '</td><td data-l="Target">' + esc(x.target) + '</td><td data-l="Result">' + badge(x.result, x.result === 'success' ? 'green' : 'pink') + '</td><td data-l="Details">' + d + '</td></tr>'; }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Target</th><th>Result</th><th>Details</th></tr></thead><tbody>' + (rows || '<tr><td colspan="6" class="empty">No actions recorded in this session yet.</td></tr>') + '</tbody></table></section>' +
      '<p class="hint">Denied attempts are recorded too. Production: an append-only log on the server (account, time, IP, before / after values) that admins cannot edit or delete. ' + needs() + '</p>';
  }
  function pRoles() {
    var rows = [['View dashboard, orders, inventory, claims', 'dashboard.read'], ['View customers', 'customers.read'], ['Adjust a customer’s purchased quantity', 'customer.quantity.adjust'], ['Change a customer’s address', 'customer.address.change'], ['Send a customer password reset', 'customer.password.reset'], ['Set a customer’s referral code', 'customer.referral.set'], ['Read the audit log', 'audit.read']];
    var t = rows.map(function (r) { var p = A.perms[r[1]]; return '<tr><td data-l="Permission">' + r[0] + '</td><td data-l="Admin" class="c">' + (p.indexOf('admin') > -1 ? '<span class="yes">Yes</span>' : '<span class="no">No</span>') + '</td><td data-l="Super Admin" class="c"><span class="yes">Yes</span></td></tr>'; }).join('');
    return '<section class="card tw"><table class="tbl"><thead><tr><th>Permission</th><th class="c">Admin</th><th class="c">Super Admin</th></tr></thead><tbody>' + t + '</tbody></table></section>' +
      '<p class="hint">Production: roles are stored on the server account and checked on every request. Hiding a menu is not access control. Admin accounts should also require two-step verification. ' + needs() + '</p>';
  }

  var PAGES = { dashboard: pDashboard, orders: pOrders, inventory: pInventory, claims: pClaims, customers: pCustomers, audit: pAudit, roles: pRoles };
  function render() {
    var r = route(), view = $('#adBody'), title, extra = EXT.pages[r.page];
    if (r.page === 'customers' && r.id) { view.innerHTML = pCustomer(r.id, r.tab); title = 'Customers'; }
    else if (PAGES[r.page]) { view.innerHTML = PAGES[r.page](); title = TITLE[r.page]; }
    else if (extra) { view.innerHTML = extra(); title = TITLE[r.page]; }
    else { view.innerHTML = '<section class="card"><h2>Page not found</h2><p><a href="#dashboard">Back to dashboard</a></p></section>'; title = 'Not found'; }
    $('#adTitle').textContent = title; $('#adCrumb').textContent = title; $('#adSub').textContent = SUB[r.page] || ''; $('#adSub').hidden = !SUB[r.page]; document.title = title + ' · Admin · MiracleCoat';
    $$('[data-nav]').forEach(function (a) { var on = a.getAttribute('data-nav') === r.page; if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (extra) EXT.after(r.page);
    window.scrollTo(0, 0);
  }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }

  function showMsg(form, text, ok) { var m = $('.msg', form); m.textContent = text || ''; m.className = 'msg' + (text ? (ok ? ' ok' : ' err') : ''); }
  function onClick(e) {
    var q = e.target.closest('[data-qty]'); if (q) { var p = q.getAttribute('data-qty').split(':'), r = route(); $('#qtyForm').innerHTML = qtyForm(r.id, p[0], +p[1]); updImpact(); var c = $('#qtyCard'); c.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); $('input[name=to]', c).focus(); return; }
    if (e.target.closest('[data-cancel="qty"]')) { $('#qtyForm').innerHTML = ''; }
  }
  function updImpact() {
    var f = $('form[data-form=qty]'); if (!f) return; var c = A.customer(f.dataset.c), o = c.orders.filter(function (x) { return x.id === f.dataset.o; })[0], li = +f.dataset.l, l = o.lines[li];
    var cur = A.curQty(o, li), to = parseInt(f.elements.to.value, 10), box = $('#qtyImpact');
    if (!(to >= 1)) { box.innerHTML = '<span class="muted">Enter a quantity of 1 or more.</span>'; return; }
    var d = to - cur, unit = l.amt / l.q;
    box.innerHTML = d === 0 ? '<span class="muted">No change.</span>' : '<div><span>Line total</span><b>' + money(cur * unit, 2) + ' → ' + money(to * unit, 2) + ' (' + (d > 0 ? '+' : '') + money(d * unit, 2) + ')</b></div><div><span>Reserved stock · ' + esc(A.pname(l.pid)) + '</span><b>' + (d > 0 ? '+' : '−') + Math.abs(d) + ' units</b></div><div><span>Original order</span><b>Kept as ordered (' + l.q + ')</b></div>';
  }
  function onInput(e) {
    var f = e.target.form; if (!f) return;
    if (f.dataset.form === 'qty') updImpact();
    if (f.dataset.form === 'ref' && e.target.name === 'code') {
      var v = e.target.value.toUpperCase(); e.target.value = v; var o = $('#refChk'); if (!v) { o.textContent = ''; o.className = 'fe'; return; }
      var ck = A.codeCheck(v, f.dataset.c); o.textContent = ck.ok ? '“' + ck.code + '” is available.' : ck.msg; o.className = 'fe ' + (ck.ok ? 'ok' : 'bad');
    }
  }
  function onSubmit(e) {
    var f = e.target.closest('form[data-form]'); if (!f) return; e.preventDefault(); var k = f.dataset.form, el = f.elements, r;
    showMsg(f, '');
    $$('.fe[data-e]', f).forEach(function (x) { x.textContent = ''; });
    if (k === 'qty') {
      if (!el.ok.checked) return showMsg(f, 'Tick the box to confirm.');
      r = A.adjustQuantity({ customer: f.dataset.c, order: f.dataset.o, line: +f.dataset.l, to: el.to.value, reason: el.reason.value });
    } else if (k === 'addr') {
      r = A.changeAddress({ customer: f.dataset.c, reason: el.reason.value, address: { name: el.name.value, line1: el.line1.value, line2: el.line2.value, city: el.city.value, state: el.state.value, zip: el.zip.value } });
      if (r.fields) Object.keys(r.fields).forEach(function (n) { var x = $('.fe[data-e=' + n + ']', f); if (x) { x.textContent = r.fields[n]; x.className = 'fe bad'; } });
    } else if (k === 'pwd') {
      r = A.requestPasswordReset({ customer: f.dataset.c, reason: el.reason.value, confirm: el.confirm.value, signOutAll: el.signOutAll.checked });
    } else if (k === 'ref') {
      r = A.setReferralCode({ customer: f.dataset.c, code: el.code.value, reason: el.reason.value });
    }
    if (!r.ok) { showMsg(f, r.message || 'Could not save.'); if (r.error === 'FORBIDDEN') render(); return; }
    toast({ qty: 'Quantity adjusted (mock). Added to the audit log.', addr: 'New address saved (mock). Existing orders were not changed.', pwd: 'Reset link requested (mock). Nothing was emailed.', ref: 'Referral code saved (mock).' }[k]);
    render();
  }

  shell(); render(); window.addEventListener('hashchange', render);
})();
