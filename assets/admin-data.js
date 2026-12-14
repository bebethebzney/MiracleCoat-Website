/* ═════ Admin / Super Admin — 목업용 "서버" 계층 (V322) ═════
 * 이 파일은 서버·데이터베이스가 없는 목업에서 관리자 화면을 시연하기 위한 가짜 백엔드입니다. 보안 기능이 아닙니다.
 *   · 모든 변경은 sessionStorage('mcAdminMock')에만 저장되며 로그아웃/탭 종료 시 사라집니다.
 *   · 각 변경 함수는 맨 앞에서 authorize()로 역할을 확인하고, 실패하면 FORBIDDEN 과 함께 감사 로그에 'denied' 를 남깁니다.
 *     화면에서 버튼을 숨기는 것과 별개로 이 확인이 한 번 더 일어나도록 만든 구조이며, 실제 서비스에서는 이 확인이 반드시 서버에서 일어나야 합니다.
 *   · 데이터 출처: assets/dealer-accounts.js 의 테스트 계정 2개(주문·등급). 주소·이메일·재고 수량·추천 코드 데이터는 아직 없으므로 지어내지 않고 비워 둡니다.
 * 서버 연동 시: window.MCAdminAPI 의 각 함수를 같은 이름의 REST/GraphQL 호출로 바꾸면 화면(admin.js)은 그대로 쓸 수 있습니다. 상세 요구사항은 docs/ADMIN_SYSTEM_REQUIREMENTS.md */
(function () {
  'use strict';
  var KEY = 'mcAdminMock', ACC = window.MC_ACCOUNTS || {}, D = window.MCD || {};

  /* ── 권한표: 권한 → 허용 역할 (서버에서는 이 표가 서버 코드/정책에 있어야 함) ── */
  var PERM = {
    'dashboard.read': ['admin', 'superadmin'], 'orders.read': ['admin', 'superadmin'], 'inventory.read': ['admin', 'superadmin'],
    'claims.read': ['admin', 'superadmin'], 'customers.read': ['admin', 'superadmin'], 'roles.read': ['admin', 'superadmin'],
    'customer.quantity.adjust': ['superadmin'], 'customer.address.change': ['superadmin'],
    'customer.password.reset': ['superadmin'], 'customer.referral.set': ['superadmin'], 'audit.read': ['superadmin'],
    /* V322: Members / Referrers / Referral links / Promo banner — 읽기는 Admin·Super Admin, 변경은 모두 Super Admin 전용 */
    'members.read': ['admin', 'superadmin'], 'referrals.read': ['admin', 'superadmin'], 'promo.read': ['admin', 'superadmin'],
    'members.decide': ['superadmin'], 'members.tier': ['superadmin'], 'members.role': ['superadmin'],
    'referrals.assign': ['superadmin'], 'referrals.handover': ['superadmin'], 'referrals.issue': ['superadmin'], 'promo.save': ['superadmin']
  };
  var LABEL = {
    'customer.quantity.adjust': 'Adjust purchased quantity', 'customer.address.change': 'Change customer address',
    'customer.password.reset': 'Send password reset', 'customer.referral.set': 'Set referral code', 'audit.read': 'Read audit log',
    'members.decide': 'Approve / decline member', 'members.tier': 'Change member tier', 'members.role': 'Change member role',
    'referrals.assign': 'Assign / remove referrer', 'referrals.handover': 'Hand over dealers', 'referrals.issue': 'Issue referrer code', 'promo.save': 'Save promo banner'
  };

  function sess() { try { var s = JSON.parse(sessionStorage.getItem('mcDealerSession') || 'null'); return s && s.exp > Date.now() ? s : null; } catch (e) { return null; } }
  function role() { var s = sess(); return s && (s.role === 'admin' || s.role === 'superadmin') ? s.role : null; }
  function actor() { var s = sess(); return { name: (s && s.name) || 'unknown', role: role() || (s && s.role) || 'none' }; }

  function load() {
    try { var s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (s) return s; } catch (e) {}
    return { adjustments: [], addresses: {}, resets: [], referral: {}, audit: [], seq: 1, mem: {}, dl: {}, rx: {}, rc: {} };
  }
  var ST = load(); ST.mem = ST.mem || {}; ST.dl = ST.dl || {}; ST.rx = ST.rx || {}; ST.rc = ST.rc || {};
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) {} }
  function stamp() { return new Date().toISOString(); }
  function nid(p) { return p + '-' + String(ST.seq++).padStart(4, '0'); }
  function log(action, target, result, detail) {
    var a = actor();
    ST.audit.unshift({ id: nid('AUD'), at: stamp(), actor: a.name, role: a.role, action: action, target: target || '', result: result, detail: detail || null });
    save();
  }

  /* ── 고객: 테스트 계정에서 만든 읽기 전용 목록 ── */
  var CUSTOMERS = Object.keys(ACC).map(function (k, i) {
    var a = ACC[k], u = a.user || {};
    return { id: 'C-' + (1001 + i), profile: k, name: u.name || '—', shop: u.shop || '—', tier: u.tier || '—', member: u.member || null, since: u.since || '—',
      orders: (a.orders || []).map(function (o) { return JSON.parse(JSON.stringify(o)); }) };
  });
  function customer(id) { for (var i = 0; i < CUSTOMERS.length; i++) if (CUSTOMERS[i].id === id) return CUSTOMERS[i]; return null; }
  function pname(pid) { var p = (D.products || []).filter(function (x) { return x.id === pid; })[0]; return p ? p.name : pid; }

  /* 수량 조정은 원본 주문을 덮어쓰지 않고 '조정 기록'으로 쌓고, 현재 수량 = 원본 + 조정 합계 */
  function adjFor(oid, li) { return ST.adjustments.filter(function (x) { return x.order === oid && x.line === li; }); }
  function curQty(o, li) { var q = o.lines[li].q, a = adjFor(o.id, li); return a.length ? a[0].to : q; }

  function deny(perm, target) { log(perm, target, 'denied', { reason: 'role ' + actor().role + ' is not allowed' }); return { ok: false, error: 'FORBIDDEN', status: 403, message: 'Only Super Admin can do this.' }; }
  function guard(perm, target) { var r = role(); if (!r || PERM[perm].indexOf(r) < 0) return deny(perm, target); return null; }

  /* ── 검증 ── */
  var RESERVED = ['ADMIN', 'TEST', 'MIRACLE', 'MIRACLECOAT', 'NULL', 'NONE', 'DEALER', 'STAFF'];
  function codeCheck(code, selfId) {
    var c = String(code || '').trim().toUpperCase();
    if (!c) return { ok: false, msg: 'Enter a code.' };
    if (!/^[A-Z0-9]{4,12}$/.test(c)) return { ok: false, msg: 'Use 4–12 letters or numbers (no spaces or symbols).' };
    if (RESERVED.indexOf(c) > -1) return { ok: false, msg: 'This code is reserved.' };
    for (var id in ST.referral) if (id !== selfId && ST.referral[id].code === c) return { ok: false, msg: 'This code is already used by another customer.' };
    return { ok: true, code: c };
  }
  function addrCheck(a) {
    var e = {};
    if (!a.name || a.name.trim().length < 2) e.name = 'Enter the recipient or shop name.';
    if (!a.line1 || a.line1.trim().length < 3) e.line1 = 'Enter the street address.';
    if (!a.city || a.city.trim().length < 2) e.city = 'Enter the city.';
    if (!/^[A-Za-z]{2}$/.test(a.state || '')) e.state = 'Use the 2-letter state code.';
    if (!/^\d{5}(-\d{4})?$/.test(a.zip || '')) e.zip = 'Use a 5-digit ZIP (or ZIP+4).';
    return e;
  }


  /* ═══ V322: 시연 영상의 샘플 데이터(Members / Referrers / Referral links). 영상에 없는 값(전화·가입일·월별 매출 등)은 지어내지 않고 비워 둡니다. ═══ */
  var TIERS_ = (D.tiers || []).map(function (t) { return String(t.n || t.name || t).toUpperCase(); });
  var MEMBERS = [
    { id: 'M-1', shop: '[Shop name]', contact: 'Jamie Lee', email: 'jlee@yourshop.com', tier: 'NEW', role: 'USER', status: 'Pending', phone: '(512) 555-0134', loc: 'Austin, TX · US', joined: 'Dec 8, 2026', ref: 'WRAPKING' },
    { id: 'M-2', shop: 'WrapWorks', contact: 'Kacper Z.', email: 'kacper@wrapworks.pl', tier: 'NEW', role: 'USER', status: 'Pending' },
    { id: 'M-3', shop: 'Detail Pro', contact: 'Saleh M.', email: 'saleh@detailpro.ae', tier: 'NEW', role: 'USER', status: 'Pending' },
    { id: 'M-4', shop: 'Garage Customs', contact: 'Jeff L.', email: 'jeff@garagecustoms.com', tier: 'PLATINUM', role: 'USER', status: 'Active' },
    { id: 'M-5', shop: 'Shield Lab', contact: 'Fady G.', email: 'fady@shieldlab.com', tier: 'GOLD', role: 'USER', status: 'Active' },
    { id: 'M-6', shop: 'Wrap King Media', contact: 'Jordan W.', email: 'jordan@wrapking.com', tier: 'NEW', role: 'PARTNER', status: 'Active' },
    { id: 'M-7', shop: 'Winter Detail', contact: 'Robert W.', email: 'rob@winterdetail.com', tier: 'SILVER', role: 'USER', status: 'Active' },
    { id: 'M-8', shop: 'Closed Shop', contact: 'Old Account', email: 'info@closedshop.com', tier: 'NEW', role: 'USER', status: 'Inactive' }
  ];
  var ROLES_ = ['USER', 'PARTNER'];
  var REFERRERS = [
    { id: 'R-1', name: 'MiracleCoat USA', email: 'sales@miraclecoatusa.com', code: 'MIRACLECOAT', region: 'GLOBAL', sales: 137000, extra: 40, dec: null, monthly: null },
    { id: 'R-2', name: 'Wrap King Media', email: 'jordan@wrapking.com', code: 'WRAPKING', region: 'GLOBAL', sales: 45610, extra: 2, dec: 3980, monthly: [1200, 2300, 2000, 3100, 4500, 3000, 5300, 4900, 3700, 6200, 5500, 3980] },
    { id: 'R-3', name: 'MiracleCoat Korea', email: 'korea@miraclecoat.kr', code: 'MIRACLECOATKR', region: 'KO', sales: 35300, extra: 11, dec: null, monthly: null },
    { id: 'R-4', name: 'Sync Wraps', email: 'info@syncwraps-sample.com', code: 'SYNC', region: 'GLOBAL', sales: 13020, extra: 3, dec: 1300, monthly: [null, null, 640, 980, 1200, 760, 1500, 1700, 990, 2100, 1900, 1300] },
    { id: 'R-5', name: 'Peter C.', email: '', code: 'PETER', region: 'GLOBAL', sales: 7580, extra: 3, dec: null, monthly: null },
    { id: 'R-6', name: 'Obel Kang', email: '', code: 'OBELKANG', region: 'KO', sales: 3210, extra: 2, dec: null, monthly: null },
    { id: 'R-7', name: 'New Partner', email: '', code: 'NEWPARTNER', region: 'GLOBAL', sales: 0, extra: 0, dec: 0, monthly: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
    { id: 'R-8', name: 'Ga Rim L.', email: 'garim@miraclecoatusa.com', code: null, region: 'GLOBAL', sales: 0, extra: 0, dec: null, monthly: null },
    { id: 'R-9', name: 'Dewey A.', email: 'dewey@sample.com', code: null, region: 'GLOBAL', sales: 0, extra: 0, dec: null, monthly: null }
  ];
  var DEALERS = [
    { id: 'DL-1', name: 'Northside Wraps', email: 'alex@northside.com', region: 'GLOBAL', loc: 'Austin, TX', tier: 'GOLD', sales: 12840, ref: 'R-2' },
    { id: 'DL-2', name: 'Kyle’s Detail', email: 'kyle@kyledetail.com', region: 'GLOBAL', ref: null },
    { id: 'DL-3', name: '407 Customs', email: 'info@407customs.com', region: 'GLOBAL', ref: 'R-1' },
    { id: 'DL-4', name: 'A1 Wraps Florida', email: 'hello@a1wraps.com', region: 'GLOBAL', ref: null },
    { id: 'DL-5', name: 'Ace Car Tint', email: 'ace@sample.kr', region: 'KO', ref: 'R-3' },
    { id: 'DL-6', name: 'Abundance Auto', email: 'jose@abundance.com', region: 'GLOBAL', ref: 'R-4' },
    { id: 'DL-7', name: 'DHP Customs', email: 'admin@dhp.com', region: 'GLOBAL', ref: null },
    { id: 'DL-8', name: 'Coastline Detail', email: 'ben@coastline.com', region: 'GLOBAL', loc: 'San Diego, CA', tier: 'PLATINUM', sales: 18420, ref: 'R-2' },
    { id: 'DL-9', name: 'Peak PPF Studio', email: '', region: 'GLOBAL', loc: 'Denver, CO', tier: 'SILVER', sales: 7310, ref: 'R-2' },
    { id: 'DL-10', name: 'Urban Tint Co.', email: '', region: 'GLOBAL', loc: 'Chicago, IL', tier: 'SILVER', sales: 5160, ref: 'R-2' }
  ];
  function byId(list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; }
  function memberView(m) { var o = ST.mem[m.id] || {}; var v = {}; for (var k in m) v[k] = m[k]; for (var k2 in o) v[k2] = o[k2]; return v; }
  function refCode(r) { return ST.rc[r.id] || r.code; }
  function dealerRef(d) { return ST.dl.hasOwnProperty(d.id) ? ST.dl[d.id] : d.ref; }
  function refExtra(r) { return ST.rx.hasOwnProperty(r.id) ? ST.rx[r.id] : r.extra; }
  function refView(r) { var n = refExtra(r) + DEALERS.filter(function (d) { return dealerRef(d) === r.id; }).length; var v = {}; for (var k in r) v[k] = r[k]; v.code = refCode(r); v.dealers = n; return v; }
  function dealerView(d) { var v = {}; for (var k in d) v[k] = d[k]; v.ref = dealerRef(d); return v; }
  function memTarget(id) { return id; }

  var API = {
    role: role, actor: actor, perm: function (p) { var r = role(); return !!r && PERM[p] && PERM[p].indexOf(r) > -1; },
    customers: function () { return CUSTOMERS; }, customer: customer, pname: pname, curQty: curQty, codeCheck: codeCheck, addrCheck: addrCheck,
    state: function () { return ST; }, label: LABEL, perms: PERM,
    claims: function () { return D.adminClaims || []; },
    /* 읽기 */
    audit: function () { var g = guard('audit.read', 'audit-log'); if (g) return g; return { ok: true, rows: ST.audit.slice() }; },
    /* 쓰기 — 전부 guard() 로 시작 */
    adjustQuantity: function (p) {
      var g = guard('customer.quantity.adjust', p && p.order); if (g) return g;
      var c = customer(p.customer), o = c && c.orders.filter(function (x) { return x.id === p.order; })[0];
      if (!o || !o.lines[p.line]) return { ok: false, error: 'NOT_FOUND', message: 'Order line not found.' };
      if (o.status !== 'Processing') return { ok: false, error: 'LOCKED', message: 'Only orders that have not shipped can be changed. Shipped or delivered orders need a return or credit memo.' };
      var to = parseInt(p.to, 10), from = curQty(o, p.line);
      if (!(to >= 1 && to <= 999)) return { ok: false, error: 'INVALID', message: 'Quantity must be a whole number from 1 to 999. To cancel a line, cancel the order.' };
      if (to === from) return { ok: false, error: 'INVALID', message: 'The new quantity is the same as the current quantity.' };
      if (!p.reason || p.reason.trim().length < 10) return { ok: false, error: 'INVALID', message: 'Enter a reason (at least 10 characters).' };
      var ln = o.lines[p.line], unit = ln.amt / ln.q;
      var rec = { id: nid('ADJ'), customer: c.id, order: o.id, line: p.line, product: ln.pid, from: from, to: to, delta: to - from, unit: unit, amountDelta: (to - from) * unit,
        stockDelta: -(to - from), reason: p.reason.trim(), by: actor().name, at: stamp() };
      ST.adjustments.unshift(rec);
      log('customer.quantity.adjust', c.id + ' · order #' + o.id, 'success', { before: { qty: from }, after: { qty: to }, reason: rec.reason, adjustment: rec.id });
      return { ok: true, record: rec };
    },
    changeAddress: function (p) {
      var g = guard('customer.address.change', p && p.customer); if (g) return g;
      var c = customer(p.customer); if (!c) return { ok: false, error: 'NOT_FOUND' };
      var e = addrCheck(p.address); if (Object.keys(e).length) return { ok: false, error: 'INVALID', fields: e, message: 'Check the highlighted fields.' };
      if (!p.reason || p.reason.trim().length < 10) return { ok: false, error: 'INVALID', message: 'Enter a reason (at least 10 characters).' };
      var list = ST.addresses[c.id] = ST.addresses[c.id] || [];
      var prev = list[0] || null;
      var rec = { id: nid('ADDR'), address: { name: p.address.name.trim(), line1: p.address.line1.trim(), line2: (p.address.line2 || '').trim(), city: p.address.city.trim(), state: p.address.state.toUpperCase(), zip: p.address.zip.trim() },
        reason: p.reason.trim(), by: actor().name, at: stamp() };
      list.unshift(rec);
      log('customer.address.change', c.id, 'success', { before: prev ? prev.address : null, after: rec.address, reason: rec.reason, note: 'Existing orders keep their own shipping address.' });
      return { ok: true, record: rec };
    },
    requestPasswordReset: function (p) {
      var g = guard('customer.password.reset', p && p.customer); if (g) return g;
      var c = customer(p.customer); if (!c) return { ok: false, error: 'NOT_FOUND' };
      if (String(p.confirm || '').trim().toUpperCase() !== 'RESET') return { ok: false, error: 'INVALID', message: 'Type RESET to confirm.' };
      if (!p.reason || p.reason.trim().length < 10) return { ok: false, error: 'INVALID', message: 'Enter a reason (at least 10 characters).' };
      /* 비밀번호 값은 어디에도 없음: 서버가 일회용 토큰을 만들어 고객의 인증된 이메일로 링크를 보내는 요청만 기록 */
      var rec = { id: nid('RST'), customer: c.id, expiresMin: 30, signOutAll: !!p.signOutAll, reason: p.reason.trim(), by: actor().name, at: stamp(), delivered: false };
      ST.resets.unshift(rec);
      log('customer.password.reset', c.id, 'success', { reason: rec.reason, request: rec.id, signOutAll: rec.signOutAll, note: 'Reset link requested. No password was viewed, set or stored.' });
      return { ok: true, record: rec };
    },
    setReferralCode: function (p) {
      var g = guard('customer.referral.set', p && p.customer); if (g) return g;
      var c = customer(p.customer); if (!c) return { ok: false, error: 'NOT_FOUND' };
      var ck = codeCheck(p.code, c.id); if (!ck.ok) return { ok: false, error: 'INVALID', message: ck.msg };
      if (!p.reason || p.reason.trim().length < 10) return { ok: false, error: 'INVALID', message: 'Enter a reason (at least 10 characters).' };
      var cur = ST.referral[c.id], prev = cur ? cur.code : null;
      if (prev === ck.code) return { ok: false, error: 'INVALID', message: 'This is already the customer’s code.' };
      var hist = (cur && cur.history) || [];
      if (prev) hist.unshift({ code: prev, retiredAt: stamp() });
      ST.referral[c.id] = { code: ck.code, history: hist, setBy: actor().name, at: stamp() };
      log('customer.referral.set', c.id, 'success', { before: prev, after: ck.code, reason: p.reason.trim(), note: 'Referral relationships and earned rewards are linked to the customer, not to the code text.' });
      return { ok: true, record: ST.referral[c.id] };
    },

    /* ── V322: Members ── */
    members: function () { return MEMBERS.map(memberView); }, tiers: function () { return ['NEW'].concat(TIERS_.filter(function (t) { return t !== 'NEW'; })); }, roles: function () { return ROLES_; },
    memberAct: function (p) {      /* p: {ids:[], act:'approve'|'decline'|'deactivate'|'reactivate'|'tier'|'role', value} — 대상별로 처리하고 건너뛴 수를 돌려줌 */
      var perm = p.act === 'tier' ? 'members.tier' : p.act === 'role' ? 'members.role' : 'members.decide';
      var g = guard(perm, (p.ids || []).join(',')); if (g) return g;
      var done = 0, skipped = 0, names = [];
      if (p.act === 'tier' && this.tiers().indexOf(String(p.value)) < 0) return { ok: false, error: 'INVALID', message: 'Choose a tier from the list.' };
      if (p.act === 'role' && ROLES_.indexOf(String(p.value)) < 0) return { ok: false, error: 'INVALID', message: 'Choose a role from the list.' };
      (p.ids || []).forEach(function (id) {
        var m = byId(MEMBERS, id); if (!m) { skipped++; return; } var v = memberView(m), o = ST.mem[id] = ST.mem[id] || {}, before, after;
        if (p.act === 'approve') { if (v.status !== 'Pending') { skipped++; return; } before = v.status; o.status = after = 'Active'; }
        else if (p.act === 'decline') { if (v.status !== 'Pending') { skipped++; return; } before = v.status; o.status = after = 'Inactive'; }
        else if (p.act === 'deactivate') { if (v.status !== 'Active') { skipped++; return; } before = v.status; o.status = after = 'Inactive'; }
        else if (p.act === 'reactivate') { if (v.status !== 'Inactive') { skipped++; return; } before = v.status; o.status = after = 'Active'; }
        else if (p.act === 'tier') { if (v.tier === p.value) { skipped++; return; } before = v.tier; o.tier = after = p.value; }
        else if (p.act === 'role') { if (v.role === p.value) { skipped++; return; } before = v.role; o.role = after = p.value; }
        else { skipped++; return; }
        done++; names.push(m.shop);
        log(perm, id + ' · ' + m.shop, 'success', { before: before, after: after, note: p.act });
      });
      save();
      if (!done) return { ok: false, error: 'NOOP', message: 'Nothing to change for the selected members.' };
      return { ok: true, done: done, skipped: skipped };
    },
    /* ── V322: Referrers / Referral links ── */
    referrers: function () { return REFERRERS.map(refView); },
    referrer: function (id) { var r = byId(REFERRERS, id); return r ? refView(r) : null; },
    dealers: function () { return DEALERS.map(dealerView); },
    assignReferrer: function (p) {   /* p: {ids:[dealer ids], to: referrer id | null(=remove)} */
      var g = guard('referrals.assign', (p.ids || []).join(',')); if (g) return g;
      var to = p.to ? byId(REFERRERS, p.to) : null; if (p.to && (!to || !refCode(to))) return { ok: false, error: 'INVALID', message: 'Choose a referrer that has a code.' };
      var n = 0;
      (p.ids || []).forEach(function (id) { var d = byId(DEALERS, id); if (!d) return; var cur = dealerRef(d); if ((cur || null) === (p.to || null)) return;
        ST.dl[id] = p.to || null; n++; var a = cur ? byId(REFERRERS, cur) : null;
        log('referrals.assign', id + ' · ' + d.name, 'success', { before: a ? a.name : null, after: to ? to.name : null, note: to ? 'assigned' : 'referrer removed' }); });
      save(); if (!n) return { ok: false, error: 'NOOP', message: 'No change: the selected dealers already have this setting.' };
      return { ok: true, changed: n };
    },
    handover: function (p) {         /* p: {from, to} — 한 추천인의 모든 딜러를 다른 추천인에게 */
      var g = guard('referrals.handover', p && (p.from + '→' + p.to)); if (g) return g;
      var a = byId(REFERRERS, p.from), b = byId(REFERRERS, p.to);
      if (!a || !b) return { ok: false, error: 'INVALID', message: 'Choose both referrers.' };
      if (a.id === b.id) return { ok: false, error: 'INVALID', message: 'Choose two different referrers.' };
      if (!refCode(b)) return { ok: false, error: 'INVALID', message: b.name + ' has no referral code yet. Issue a code first.' };
      var moved = 0; DEALERS.forEach(function (d) { if (dealerRef(d) === a.id) { ST.dl[d.id] = b.id; moved++; } });
      var ex = refExtra(a); ST.rx[b.id] = refExtra(b) + ex; ST.rx[a.id] = 0; var total = moved + ex;
      if (!total) return { ok: false, error: 'NOOP', message: a.name + ' has no dealers to move.' };
      log('referrals.handover', a.name + ' → ' + b.name, 'success', { before: a.name, after: b.name, note: total + ' dealers moved (' + moved + ' listed here + ' + ex + ' not shown in the sample list)' }); save();
      return { ok: true, moved: total };
    },
    issueCode: function (p) {
      var g = guard('referrals.issue', p && p.referrer); if (g) return g;
      var r = byId(REFERRERS, p.referrer); if (!r) return { ok: false, error: 'NOT_FOUND', message: 'Referrer not found.' };
      if (refCode(r)) return { ok: false, error: 'INVALID', message: r.name + ' already has a code.' };
      var base = r.name.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 10) || 'PARTNER', code = base, n = 1;
      if (base.length < 4) base = (base + 'CODE').slice(0, 8), code = base;
      while (!codeCheck(code, r.id).ok || REFERRERS.some(function (x) { return x.id !== r.id && refCode(x) === code; })) { n++; code = base.slice(0, 11 - String(n).length) + n; if (n > 99) return { ok: false, error: 'INVALID', message: 'Could not make a code.' }; }
      ST.rc[r.id] = code; log('referrals.issue', r.id + ' · ' + r.name, 'success', { before: null, after: code, note: 'Code issued to a partner account.' }); save();
      return { ok: true, code: code };
    },
    /* ── V322: Promo banner (저장소는 assets/promo-banner.js) ── */
    promoGet: function () { var g = guard('promo.read', 'promo'); if (g && !(role())) return g; return window.MCPromo ? window.MCPromo.get() : null; },
    promoSave: function (p) {
      var g = guard('promo.save', 'promo-banner'); if (g) return g;
      var P = window.MCPromo; if (!P) return { ok: false, error: 'INVALID', message: 'Promo storage is not available.' };
      var e = {}, b = p.banner || {};
      if (!b.image) e.image = 'Add a banner image (JPG or PNG, up to 2 MB).';
      if (!b.alt || b.alt.trim().length < 3) e.alt = 'Describe the image for screen readers.';
      if (!b.title || !b.title.trim()) e.title = 'Enter a title.'; else if (b.title.trim().length > 40) e.title = 'Use up to 40 characters.';
      if (b.detail && b.detail.length > 80) e.detail = 'Use up to 80 characters.';
      if (b.link === 'custom' && !/^https:\/\/[^\s]+\.[^\s]+$/i.test(b.url || '')) e.url = 'Enter a full link that starts with https://';
      if (!b.from) e.from = 'Choose a start date.'; if (!b.until) e.until = 'Choose an end date.';
      if (b.from && b.until && b.until < b.from) e.until = 'The end date must be on or after the start date.';
      if (Object.keys(e).length) return { ok: false, error: 'INVALID', fields: e, message: 'Check the highlighted fields.' };
      var cur = P.get(), prev = cur.current;
      var nb = { id: 'B-' + Date.now().toString(36).toUpperCase(), image: b.image, alt: b.alt.trim(), title: b.title.trim(), detail: (b.detail || '').trim(), link: b.link || 'shop', url: b.link === 'custom' ? b.url.trim() : '', from: b.from, until: b.until, show: !!b.show };
      if (prev && prev.id !== nb.id) cur.past.unshift({ id: prev.id, title: prev.title, from: prev.from, until: (P.ymd() < prev.until ? P.ymd() : prev.until) });
      cur.past = cur.past.slice(0, 20); cur.current = nb;
      if (!P.save(cur)) return { ok: false, error: 'STORAGE', message: 'This browser could not store the image (storage is full). Try a smaller image.' };
      log('promo.save', nb.id + ' · ' + nb.title, 'success', { before: prev ? prev.title : null, after: nb.title, note: (nb.show ? 'shown' : 'hidden') + ' ' + nb.from + ' – ' + nb.until });
      return { ok: true, banner: nb };
    },
    reset: function () { ST = { adjustments: [], addresses: {}, resets: [], referral: {}, audit: [], seq: 1, mem: {}, dl: {}, rx: {}, rc: {} }; save(); }
  };
  window.MCAdminAPI = API;
})();
