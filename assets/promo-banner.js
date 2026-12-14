/* ═════ Promo banner 저장소 (V322) — MOCK ═════
 * 관리자(Promo banner 페이지)가 저장하고, 딜러 대시보드(dealer-home)가 읽는 "단일 프로모션 슬롯" 데이터입니다.
 * 서버가 없어서 이 브라우저의 localStorage('mcPromoBanner')에만 저장됩니다. 서버 연동 시 get()/save() 두 함수만 API 호출로 바꾸면 됩니다.
 * 기본값은 시연 영상의 Holiday sale 배너(12/1–12/31)입니다. */
(function () {
  'use strict';
  var KEY = 'mcPromoBanner';
  var DEFAULT = {
    current: { id: 'B-HOLIDAY26', image: 'media/promo-holiday-2026.svg', alt: 'Holiday sale: buy 4 or more rolls, save 20%', title: 'Holiday sale', detail: 'Discount code: HOLIDAY26',
      link: 'shop', url: '', from: '2026-12-01', until: '2026-12-31', show: true },
    past: [
      { id: 'B-BF26', title: 'Black Friday: 15% off ColorShield', from: '2026-11-24', until: '2026-11-30' },
      { id: 'B-CSM26', title: 'ColorShield Matte Black back in stock', from: '2026-11-03', until: '2026-11-16' },
      { id: 'B-SEMA26', title: 'SEMA 2026 show special', from: '2026-10-28', until: '2026-11-08' }
    ]
  };
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function get() { try { var s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s && s.current && s.past) return s; } catch (e) {} return clone(DEFAULT); }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; } }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function ymd(d) { var x = d || new Date(); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); }
  /* 'live' | 'scheduled' | 'ended' | 'hidden' — 날짜는 'YYYY-MM-DD' 문자열 비교(둘 다 포함) */
  function state(b, today) { var t = today || ymd(); if (!b) return 'hidden'; if (!b.show) return 'hidden'; if (b.from && t < b.from) return 'scheduled'; if (b.until && t > b.until) return 'ended'; return 'live'; }
  function live() { var b = get().current; return state(b) === 'live' ? b : null; }
  function label(iso) { if (!iso) return ''; var p = iso.split('-'); return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+p[1] - 1] + ' ' + (+p[2]); }
  window.MCPromo = { DEFAULT: DEFAULT, get: get, save: save, reset: reset, state: state, live: live, label: label, ymd: ymd, KEY: KEY };
})();
