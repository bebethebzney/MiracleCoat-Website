/* V322 Miracle Eternal — 제품 데이터. 등록된 Miracle Clear(Clear 8 = Miracle Coat, 7.8 MIL) 데이터에서 스펙·특징 문구를 그대로 읽어 옵니다(새 수치·기술 정보를 만들지 않음).
   · 이미지·영상은 사용하지 않습니다(coat.noImages) — 이미지 자리만 표시.
   · Warranty 는 Unlimited Warranty 로 표기(보증 기간·범위·조건은 제공되지 않아 추가하지 않음). */
(function () {
  var L = window.MC_PRODUCTS; if (!L) return;
  var c = null; L.forEach(function (p) { if (p.slug === 'miracle-coat') c = p; }); if (!c) return;
  var PFXe = (function () { var m = (location.pathname || '').match(/([^\/]*?)product-miracle-[a-z]+\.html$/); return m ? m[1] : 'V322'; })();
  var spec = function (l) { for (var i = 0; i < c.specs.length; i++) if (c.specs[i].l === l) return c.specs[i]; return null; };
  var thick = spec('Thickness'), fin = spec('Finish'), uv = spec('UV protection');
  L.push({
    slug: 'miracle-eternal', file: PFXe + 'product-miracle-eternal.html', name: 'Miracle Eternal', type: 'PPF', catLabel: 'Clear PPF', tag: 'Clear Gloss', cardCap: 'Clear PPF · Clear Gloss',
    official: '', views: c.views, crops: [], img: '', noFaq: true, hl: c.coat && c.coat.hl,
    sub: 'Color cap sheet for easier cutting',
    lede: 'Clear PPF with a color cap sheet applied to the back of the film for easier cutting and handling, and an unlimited warranty.',
    finishes: c.finishes,
    whyEyebrow: 'Why Miracle Eternal', whyTitle: 'Six reasons to choose it.',
    whys: c.whys,
    specs: [
      { l: 'Thickness', v: thick.pair[0].v, cap: true, n: 'Color cap sheet included' },   /* V322: 별도 Back sheet 칸 대신 Thickness 안에 통합 */
      fin, uv,
      { l: 'Warranty', v: 'Unlimited' }
    ],
    eternal: {
      capLabel: 'COLOR CAP SHEET INCLUDED', capDesc: 'A colored backing layer that helps installers identify and handle cutting lines with greater ease.',
      capTitle: 'COLOR CAP SHEET', capCopy: 'Designed for Easier Cutting.',
      capText: 'An integrated colored backing sheet that helps installers identify and handle the film more easily, supporting a more efficient cutting process.',
      capVideo: { mp4: 'media/eternal-capsheet.mp4', poster: 'media/eternal-capsheet-poster.jpg' },
      warEyebrow: 'Warranty', warTitle: 'Unlimited warranty', warSub: 'Miracle Eternal is covered by an unlimited warranty.',
      warLink: PFXe + 'warranty.html', warLinkText: 'Warranty overview'
    },
    heroVideo: { mp4: 'media/eternal-hero.mp4', poster: 'media/eternal-hero-poster.jpg' },   /* V322 */
    ppfCoverage: true, ppfCap: true,   /* V322: Clear 와 같은 PPF Coverage 인터랙션 + 컬러캡시트 층(Eternal 전용) */
    sixAcc: true, sixMedia: c.sixMedia, noImages: true, lightFlow: true,   /* V322: Six reasons 는 Miracle Clear 와 같은 문구·이미지(c.whys, c.sixMedia)를 그대로 사용 */
    gallery: ['', '', '', ''], galleryPh: true
  });
})();
