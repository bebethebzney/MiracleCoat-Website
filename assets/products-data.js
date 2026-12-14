/* ═════════════════════════════════════════════════════════════════════
   V115 제품 상세 페이지 — 제품별 콘텐츠 (이 파일만 고치면 5개 페이지의 내용이 바뀝니다)
   · 모든 제품 페이지의 레이아웃은 product-page.css / product-page.js 가 공통으로 만듭니다.
   · 값이 null 이면 페이지에 "[… — to be provided]" 자리표시가 표시됩니다(임의로 지어내지 않음).
   · 출처 표기: [예시] = 전달받은 예시 레이아웃 시안에 적혀 있던 문구 · [Main] = 기존 Main 페이지에 이미 있던 문구 · [확인필요] = 사실 확인 전
   · Miracle X(단종)는 제품 목록과 상세 페이지 제작 대상에서 제외했습니다.
   · 새 제품 추가: 아래에 객체 하나 추가 → V115product-miracle-coat.html 을 복사해 파일명과 data-product 값만 바꾸면 됩니다.
   ═════════════════════════════════════════════════════════════════════ */
/* ── 페이지 간 이동 링크의 버전 접두어(PFX) ──
   페이지 파일명은 V117product-miracle-m.html 처럼 버전이 붙습니다. 지금 열린 페이지의 파일명에서 접두어를 읽어 와서
   다른 제품·Main 으로 가는 링크에 그대로 붙입니다. 그래서 버전을 올려도 이 파일은 고칠 필요가 없습니다(assets 파일명에는 버전이 없음).
   파일명에서 읽지 못하면(예: 폴더 주소로 열림) 아래 기본값을 씁니다. */
var PFX = (function () { var m = (location.pathname || '').match(/([^\/]*?)product-miracle-[a-z]+\.html$/); return m ? m[1] : 'V128'; })();
/* V229 Ambient self-healing 공통 영상 — 모든 제품 페이지의 자체 치유 카드가 이 한 개 에셋을 공유합니다(제품별 영상 없음). 음소거·루프·자동재생은 px-six.js 의 기존 방식 */
var AMBIENT_HEAL = { src: 'media/common/ambient-self-healing.mp4', type: 'video', poster: 'media/common/ambient-self-healing-poster.webp', pos: '40% 50%', alt: 'Close-up of a silver car panel and headlight as light scratches in the film fade away' };
window.MC_PRODUCTS = [
  {
    gallery: ['media/miracle-coat-gallery-01.jpg','media/miracle-coat-gallery-02.jpg','media/miracle-coat-gallery-03.jpg','media/miracle-coat-gallery-04.jpg'],   /* V115: Gallery 전용 이미지 4장 (첨부 순서) — 이 줄이 있는 제품만 적용 */
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (Miracle Clear Satin과 동일) */
    slug: 'miracle-coat', sixAcc: true, ppfCoverage: true,
    /* V223 Six reasons 미디어(카드 순서 01–06). 02 Ambient self-healing 은 아직 비어 있음(null). pos = 크롭 기준점(object-position) */
    sixMedia: [
      { src: 'media/coat/six-ferrari.webp',  type: 'image', pos: '58% 50%', alt: 'Red Ferrari bodywork and rear glass covered in water droplets' },
      AMBIENT_HEAL,
      { src: 'media/coat/six-silver.webp',   type: 'image', pos: '50% 72%', alt: 'Silver sports car, front three-quarter view, parked on a town street' },
      { src: 'media/coat/six-mustang.webp',  type: 'image', pos: '50% 56%', alt: 'Blue Ford Mustang Shelby GT350 in side profile outside a brick building' },
      { src: 'media/coat/six-gloss-enhancement.mp4', type: 'video', poster: 'media/coat/six-gloss-enhancement-poster.webp', pos: '58% 50%', alt: 'Black car side panel with glossy reflections' },   /* V223: 영상(음소거·루프). 이전 BMW 이미지 six-bmw-rear.webp 는 media/ 에 보관 */
      { src: 'media/coat/six-seamless-application.mp4', type: 'video', poster: 'media/coat/six-seamless-application-poster.webp', pos: '50% 52%', alt: 'Installer applying clear film to a black carbon-fibre sports car' }   /* V223: 영상(음소거·루프) */
    ],
 views:[[.5,.65,1],[.55,.62,2.2],[.35,.62,2],[.72,.7,2.2],[.5,.6,1.5],[.5,.65,1]], crops:[{x:.55,y:.62,z:2.4,s:'tall'},{x:.45,y:.66,z:1.6,s:'wide'},{x:.72,y:.7,z:2.6,s:'sq'}], file: PFX + 'product-miracle-coat.html', name: 'Miracle Clear', type: 'PPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-coat',
    catLabel: 'Clear PPF', tag: 'Clear Gloss',
    img: 'media/product-01.jpg', heroPos: '50% 78%', whyPos: '50% 72%',
    sub: 'Perfect Protection Formula',                                                    /* [예시] */
    lede: 'Our signature film. The highest level of protection for every surface, in the clearest, glossiest finish we make.', /* [예시] */
    finishes: ['Gloss'],                                                                  /* [예시] */
    whyEyebrow: 'Why Miracle Clear', whyTitle: 'Six reasons it is our signature film.',   /* [예시] */
    whys: [
      { t: 'Slick hydrophobic topcoat', d: 'A nano-ceramic-infused topcoat repels liquids with ease. Rain, mud and marker ink slide off, so cleaning is simpler.' },
      { t: 'Ambient self-healing', d: 'A low-temperature self-healing layer lets minor scratches and swirl marks disappear with heat (approx. 96°F), with no polishing required.' },
      { t: 'UV and yellowing protection', d: 'Every layer is engineered to block 99% of harmful UV rays, with 10+ years of non-yellowing performance.' },
      { t: 'Absolute clarity', d: 'Truly invisible protection with zero orange peel, haze or color tint, so your paint\'s true color shows through.' },
      { t: 'Gloss enhancement', d: 'A high-gloss finish that enhances the depth and brilliance of factory paint for a wet, showroom-like look, year-round.' },
      { t: 'Seamless application', d: 'Premium U.S. and German TPU stretches over complex panels, with no glue lines and no lifting.' }
    ],
    specs: [                                                                              /* [예시] 수치는 시안 기준 — 사실 확인 필요 */   /* V223: 두 두께를 동일 위계로 나란히 */   /* V223: Miracle Clear 7.8 MIL(주력) · Clear 8.8 MIL(두께 옵션) */
      { l: 'Thickness', pair: [ { name: 'Miracle Coat', v: '7.8 MIL' }, { name: 'Miracle Coat Plus', v: '8.8 MIL' } ] },
      { l: 'Finish', v: 'Gloss', n: 'Zero orange peel' },
      { l: 'UV protection', v: '99%', n: 'Non-yellowing for 10+ years' },
      { l: 'Warranty', v: '10 years', n: 'Registered by your installer' }
    ],
    /* V223 전체 리뉴얼 — 이 제품의 기존 이미지만 사용(분위기용). 제목·설명·수치는 위 name / sub / lede / specs / whys 를 그대로 읽음. hl 은 각 설명문 안에 이미 있는 강조 문구 */
    coat: {
      headline: 'Protection you can\u2019t see.',   /* V223 히어로 헤드라인 (Absolute clarity: "Truly invisible protection") */
      pair: { img: 'media/mc-pc-f1c.webp', w: 1100, h: 800, pos: '50% 50%', alt: 'Silver sports car, front wheel and fender detail' },
      f: [
        { img: 'media/mc-pc-f1.webp', pos: '50% 60%', alt: 'Silver sports car, side view' },
        { img: 'media/mc-pc-f2.webp', pos: '50% 55%', alt: 'Dark green sports car under a bright sky' },
        { img: 'media/mc-pc-f3.webp', pos: '50% 50%', alt: 'Orange sports car, front detail' },
        { img: 'media/mc-pc-f4.webp', pos: '50% 55%', alt: 'White angular vehicle, front view' },
        { img: 'media/mc-pc-f5.webp', pos: '50% 60%', alt: 'Red sports car, front three-quarter view' }
      ],
      hl: ['repels liquids with ease', 'disappear with heat (approx. 96°F)', 'block 99% of harmful UV rays', 'zero orange peel, haze or color tint', 'wet, showroom-like look', 'no glue lines and no lifting']
    },
    faqA: ['Our clear films are made with zero orange peel, so they are nearly invisible. Miracle Clear is our clearest, glossiest finish, with no haze and no color tint.', 'A clear urethane film that protects your paint from rock chips, scratches, stains and UV damage. Miracle Clear adds a hydrophobic topcoat and a self-healing layer for minor scratches.', 'Miracle Clear is backed by a 10-year warranty, registered by your certified installer, and is designed to resist yellowing.'],   /* V223: Main FAQ · 제품 설명 · Warranty 페이지 문구 */
    cardCap: 'Clear PPF · Clear Gloss',
    cardDesc: 'Perfect balance of professional-grade quality, easy installation, and affordability'   /* [Main] */
  },
  {
    slug: 'miracle-m', views:[[.5,.65,1],[.36,.78,2.2],[.6,.68,2.4],[.5,.58,2],[.82,.75,2.4],[.5,.65,1]], crops:[], file: PFX + 'product-miracle-m.html', name: 'Miracle Clear Satin', type: 'PPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-m',
    /* V223: 기존 Gallery(크롭 3장) 뒤에 이어 붙는 추가 이미지 4장(첨부 순서) — 이 줄이 있는 제품만 적용 */
    galleryAdd: ['media/miracle-m-gallery-01.jpg','media/miracle-m-gallery-02.jpg','media/miracle-m-gallery-03.jpg','media/miracle-m-gallery-04.jpg'],
    galleryAddAlt: ['Satin olive-green sports car in a studio with a dark backdrop','Close-up of a satin dark car front end with grille and headlight','Satin black SUV in a dark studio, front three-quarter view','Satin black SUV in a grey studio, front three-quarter view'],
    /* V115: Hero 애니메이션 — Phantom·ColorShield·Vision 과 같은 방식. 이 제품 페이지에만 적용 */
    heroAnim: { poster: 'media/m-hero-poster.jpg', posterM: 'media/m-hero-poster-720p.jpg', webm: 'media/m-hero-1920.webm', mp4: 'media/m-hero-1920.mp4', webmM: 'media/m-hero-720p.webm', mp4M: 'media/m-hero-720p.mp4' },
    catLabel: 'Clear PPF', tag: 'Clear Satin',
    img: 'media/product-02.jpg', heroPos: '50% 72%', whyPos: '50% 68%',
    sub: 'Satin & Stealth',
    lede: 'A sleek satin finish with advanced durability and self-healing.',                /* [예시] */
    finishes: ['Satin'],
    /* V223: Gallery 복원(기존 4장 · V148 구성) — Coat 와 같은 순서(Six reasons → Gallery → 비교)로 통일 */
    whyEyebrow: 'Why Miracle Clear Satin', whyTitle: 'Satin and stealth, fully protected.',
    /* V223: Miracle Clear Satin — Coat 의 최신 Six reasons 가로 아코디언 구조 적용. 카드 문구는 아래 whys(M 고유), 이미지는 M 전용 파일만(기존 캐러셀 이미지 그대로) */
    sixAcc: true,
    /* V223: Gallery 위쪽 섹션은 이미지 없이 — 아래 이미지 목록은 보관용(사용 안 함). 되살리려면 sixMedia 이름을 바꿔 주세요 */
    sixMedia: [
      { src: 'media/miracle-m-six/stealthy-matte-finish.webp', type: 'image', pos: '50% 60%', alt: 'Front of a satin grey sports car with a black grille and badge on a cobbled street' },
      AMBIENT_HEAL,   /* V229 Self-healing 공통 영상 */
      { src: 'media/miracle-m-six/enhanced-hydrophobic-coating.webp', type: 'image', pos: '50% 45%', alt: 'Close-up of water droplets beading on a satin car door and handle' },
      { src: 'media/miracle-m-six/durable-yet-flexible.webp', type: 'image', pos: '50% 55%', alt: 'Curved rear body panel of a satin blue-grey car with a black turbo badge' }
    ],
    sixMediaOff: [
      { src: 'media/miracle-m-finish/frame-149.webp', type: 'image', pos: '50% 55%', alt: 'Silver-grey sports car with an even satin finish' },
      { src: 'media/miracle-m-gallery-02.jpg', type: 'image', pos: '50% 50%', alt: 'Close-up of a satin dark car front end with grille and headlight' },
      { src: 'media/miracle-m-gallery-03.jpg', type: 'image', pos: '50% 60%', alt: 'Satin black SUV in a dark studio' },
      { src: 'media/miracle-m-gallery-01.jpg', type: 'image', pos: '50% 60%', alt: 'Satin olive-green sports car in a studio with a dark backdrop' }
    ],
    /* V223: 이 제품만 — Why 영역을 '캐러셀(중앙 슬라이드 + 좌우 미리보기 + 번호 + 제목·설명·버튼)' 방식으로. 문장은 기존 whys 의 내용만 간추림(새 성능·수치 없음) */
    whyCarousel: [
      { img: 'media/miracle-m-finish/frame-149.webp', pos: '50% 55%', alt: 'Silver-grey sports car with an even satin finish', t: 'Stealthy satin finish', d: 'A bold, refined satin look over any factory paint, across every panel.' },
      { img: 'media/miracle-m-gallery-02.jpg', pos: '50% 50%', alt: 'Close-up of a satin dark car front end with grille and headlight', t: 'Self-healing', d: 'Low-temperature self-healing repairs minor scratches, at about 97.7°F (36.5°C).' },
      { img: 'media/miracle-m-gallery-03.jpg', pos: '50% 60%', alt: 'Satin black SUV in a dark studio', t: 'Enhanced hydrophobic coating', d: 'An advanced nano-ceramic topcoat gives instant water repellency and resists staining.' },
      { img: 'media/miracle-m-gallery-01.jpg', pos: '50% 60%', alt: 'Satin olive-green sports car in a studio with a dark backdrop', t: 'Durable yet flexible', d: 'A premium PCL-TPU base resists rock chips and micro-scratches, and stretches 363.8% before breaking.' }
    ],
    whys: [
      { t: 'Stealthy satin finish', d: 'A bold, refined satin look over any factory paint, even across every panel.' },
      { t: 'Self-healing', d: 'Low-temperature self-healing repairs minor scratches, at about 97.7°F (36.5°C).' },
      { t: 'Enhanced hydrophobic coating', d: 'An advanced nano-ceramic topcoat gives instant water repellency and resists environmental staining.' },
      { t: 'Durable yet flexible', d: 'A premium PCL-TPU base resists rock chips and micro-scratches, and stretches 363.8% before breaking for a clean install.' }
    ],
    specs: [
      { l: 'Thickness', v: '7.8 mil', n: 'Per Miracle Clear Satin spec sheet' },
      { l: 'Finish', v: 'Satin', n: 'Satin finish' },
      { l: 'UV protection', v: '99%' },
      { l: 'Warranty', v: '10 years', n: 'Registered by your installer' }
    ],
    /* V223: Miracle_M_Spec_Sheet.pdf 에서 확인되는 항목만 상세 표에 추가(히어로 Key facts 에는 넣지 않음) */
    specsMore: [
      { l: 'Construction', v: 'PCL-TPU base', n: 'Nano-ceramic topcoat · mid-high tack adhesive' },
      { l: 'Self-healing', v: '97.7°F', n: 'Low-temperature self-healing (36.5°C)' },
      { l: 'Elongation at break', v: '363.8%', n: 'Test result, PPF film' },
      { l: 'Adhesion (24 h)', v: '2312 gf/in', n: 'Test result, 180° peel' }
    ],
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (이 제품만) */
    cmpTitle: 'Gloss in. Stealth satin out.', cmpDesc: 'Drag to see factory gloss turn into an even satin finish.', cmpA: 'Factory satin',
    cmpFrames: { dir: 'media/miracle-m-finish-cut2/frame-', shadow: 'media/miracle-m-finish-cut2/shadow.webp', n: 149, ext: '.webp', w: 2048, h: 1152, alt: 'Silver-grey four-door sports car in a bright studio. Drag to compare the factory satin finish with Miracle Clear Satin.', ey: 0.514,
      edge: [0.0937,0.0938,0.0942,0.0947,0.0951,0.0956,0.096,0.0964,0.0968,0.0969,0.0969,0.0971,0.0974,0.0977,0.098,0.0986,0.1,0.1017,0.1034,0.1057,0.1084,0.1115,0.1148,0.1173,0.1199,0.1231,0.1263,0.1299,0.1331,0.1374,0.1463,0.1563,0.1672,0.1782,0.1885,0.1992,0.2103,0.2204,0.2309,0.24,0.2509,0.2635,0.2784,0.2921,0.3025,0.3125,0.3237,0.335,0.3455,0.3539,0.363,0.3734,0.3836,0.3947,0.4029,0.4119,0.4231,0.433,0.4432,0.4517,0.4613,0.4716,0.4806,0.487,0.4945,0.5003,0.5063,0.5096,0.5134,0.5171,0.5208,0.5237,0.5277,0.5318,0.5365,0.5404,0.5451,0.5517,0.5584,0.5743,0.5897,0.6048,0.6201,0.6346,0.6483,0.6612,0.6646,0.6693,0.6743,0.6801,0.6855,0.6908,0.6972,0.7038,0.7104,0.7172,0.7226,0.7291,0.7354,0.742,0.7484,0.7537,0.759,0.7651,0.771,0.7767,0.7811,0.7855,0.7913,0.7968,0.8027,0.8075,0.813,0.8188,0.8245,0.8295,0.8338,0.8376,0.8415,0.845,0.8488,0.852,0.8552,0.8596,0.8636,0.8681,0.8717,0.8753,0.8795,0.8836,0.8865,0.8895,0.892,0.8951,0.8979,0.9,0.9019,0.9036,0.905,0.9064,0.9073,0.9079,0.9085,0.909,0.9095,0.9099,0.9103,0.9106,0.9107] },
    faq: ['Can I go back to gloss later?', 'Does satin film need special care?', 'Will it look the same on every panel?'],
    faqA: ['Yes. A certified installer can remove the film, and your original gloss paint is underneath.', null, 'Yes. The satin texture is even across the whole roll.'],   /* V223: 첨부 이미지의 답변을 그대로(원문 [TBC] 표기 포함) — 이 제품만 */
    cardCap: 'Clear PPF · Clear Satin',
    cardDesc: 'A sleek satin finish with advanced durability and self-healing.'
  },
  {
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (Miracle Clear Satin과 동일) */
    lightFlow: true,   /* V223: See the difference 를 밝은 배경으로(투명 차량 이미지용, Miracle Clear Satin과 동일) */
    slug: 'miracle-phantom', sixAcc: true, sixMedia: [
      /* V231 01 The deepest black — 첨부 이미지(DSC07988_2.jpg, 원본 그대로). 이전 이미지 media/product-05.jpg 는 파일로 보관 */
      { src: 'media/phantom/deepest-black.jpg', type: 'image', pos: '50% 66%', alt: 'Satin black BMW M4 coupe with a Miracle Coat plate parked beside a grey wall' },
      AMBIENT_HEAL,
      /* V231 03 Chip and UV protection — 첨부 영상(원본 2560×1440·27초를 1280×720·음성 없음으로 인코딩, 길이·구성 그대로) */
      { src: 'media/phantom/chip-uv-protection.mp4', type: 'video', poster: 'media/phantom/chip-uv-protection-poster.webp', pos: '38% 50%', alt: 'Car wheel and tyre on a desert track' },
      /* V230 04 Gloss or Satin — 히어로와 같은 원본 영상 파일을 그대로 재사용(새 파일 없음) */
      { src: 'media/phantom-hero-1920.mp4', srcM: 'media/phantom-hero-720p.mp4', type: 'video', poster: 'media/phantom-hero-poster.jpg', posterM: 'media/phantom-hero-poster-720p.jpg', pos: '66% 50%', alt: 'Black Lamborghini changing from gloss to satin finish' } ], views:[[.6,.6,1],[.7,.6,2.4],[.65,.5,2],[.5,.75,2.2],[.6,.62,1.6],[.6,.6,1]], crops:[{x:.7,y:.6,z:2.4,s:'tall'},{x:.62,y:.62,z:1.5,s:'wide'},{x:.5,y:.75,z:2.4,s:'sq'}], file: PFX + 'product-miracle-phantom.html', name: 'Miracle Phantom', type: 'PPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-phantom',
    /* V115: Hero 애니메이션 — 프레임 이미지 120장(정방향→역방향 반복)으로 만든 영상. 이 제품 페이지에만 적용(없으면 공통 Hero 영상 사용) */
    heroAnim: { poster: 'media/phantom-hero-poster.jpg', posterM: 'media/phantom-hero-poster-720p.jpg', webm: 'media/phantom-hero-1920.webm', mp4: 'media/phantom-hero-1920.mp4', webmM: 'media/phantom-hero-720p.webm', mp4M: 'media/phantom-hero-720p.mp4' },
    catLabel: 'Black PPF', tag: 'Black',
    img: 'media/product-05.jpg', heroPos: '50% 80%', whyPos: '50% 74%',   /* Main 의 매칭: PRODUCT-03(Phantom) → product-05.jpg */
    sub: 'The Purest Black',
    lede: 'The deepest black PPF, with an elegant, strikingly dark finish in gloss or satin.', /* [예시] */
    finishes: ['Gloss', 'Satin'],
    whyEyebrow: 'Why Miracle Phantom', whyTitle: 'The purest black, fully protected.',
    whys: [
      { t: 'The deepest black', d: 'The deepest black finish, striking and elegant in both Gloss and Satin.' },
      { t: 'Advanced self-healing', d: 'Advanced self-healing technology repairs minor scratches automatically.' },
      { t: 'Chip and UV protection', d: 'Long-lasting protection against rock chips and UV damage.' },
      { t: 'Gloss or satin', d: 'Available in Gloss Black or Satin Black, so you can choose the right look for your car.' }
    ],
    specs: [
      { l: 'Thickness', v: '7.8 mil' },
      { l: 'Finish', v: 'Gloss · Satin', n: 'Black' },
      { l: 'UV protection', v: '99%' },
      { l: 'Warranty', v: '10 years', n: 'Registered by your installer' }
    ],
    /* V223: Gallery 는 첨부 이미지 5장(Frame_107·111·113·110·112)으로 교체. 기존 crops 3개는 데이터에 남겨 두되 Gallery 에는 표시되지 않음 */
    gallery: ['media/phantom-gallery-01.jpg','media/phantom-gallery-02.jpg','media/phantom-gallery-03.jpg','media/phantom-gallery-04.jpg','media/phantom-gallery-05.jpg'],
    galleryAlt: ['Satin black BMW M4 coupe with a Miracle Coat plate, front three-quarter view','Dark BMW M4 with a rear wing in a grey studio, front three-quarter view','Satin dark Audi RS6 Avant at night, front three-quarter view','Close-up of a black sports car wheel and rear fender on a city street','Black and white front view of a dark sports car on a dark background'],
    cmpTitle: 'Blacked out. Protected.', cmpDesc: 'Choose your finish: Gloss or Satin.', cmpA: 'Factory',
    finishPick: { dir: 'media/agera-frames/', n: 150, w: 1920, h: 1200, alt: 'Koenigsegg Agera in black, shown from Gloss to Satin', groupLabel: 'Choose a finish', opts: [{key:'gloss',label:'GLOSS'},{key:'satin',label:'SATIN'}], edge: [0.1169, 0.1224, 0.1279, 0.1334, 0.1388, 0.1443, 0.1498, 0.1552, 0.1607, 0.1662, 0.1717, 0.1771, 0.1826, 0.1881, 0.1935, 0.199, 0.2045, 0.21, 0.2154, 0.2209, 0.2264, 0.2318, 0.2373, 0.2428, 0.2482, 0.2537, 0.2592, 0.2647, 0.2701, 0.2756, 0.2811, 0.2865, 0.292, 0.2975, 0.303, 0.3084, 0.3139, 0.3194, 0.3248, 0.3303, 0.3358, 0.3413, 0.3467, 0.3522, 0.3577, 0.3631, 0.3686, 0.3741, 0.3796, 0.385, 0.3905, 0.396, 0.4014, 0.4069, 0.4124, 0.4178, 0.4233, 0.4288, 0.4343, 0.4397, 0.4452, 0.4507, 0.4561, 0.4616, 0.4671, 0.4726, 0.478, 0.4835, 0.489, 0.4944, 0.4999, 0.5054, 0.5109, 0.5163, 0.5218, 0.5273, 0.5327, 0.5382, 0.5437, 0.5492, 0.5546, 0.5601, 0.5656, 0.571, 0.5765, 0.582, 0.5875, 0.5929, 0.5984, 0.6039, 0.6093, 0.6148, 0.6203, 0.6257, 0.6312, 0.6367, 0.6422, 0.6476, 0.6531, 0.6586, 0.664, 0.6695, 0.675, 0.6805, 0.6859, 0.6914, 0.6969, 0.7023, 0.7078, 0.7133, 0.7188, 0.7242, 0.7297, 0.7352, 0.7406, 0.7461, 0.7516, 0.7571, 0.7625, 0.768, 0.7735, 0.7789, 0.7844, 0.7899, 0.7953, 0.8008, 0.8063, 0.8118, 0.8172, 0.8227, 0.8282, 0.8336, 0.8391, 0.8446, 0.8501, 0.8555, 0.861, 0.8665, 0.8719, 0.8774, 0.8829, 0.8884, 0.8938, 0.8993, 0.9048, 0.9102, 0.9157, 0.9212, 0.9267, 0.9321] },
    faq: ['Gloss or satin, which should I pick?', 'Can I do just the roof?', 'Is it removable?'],
    faqA: ['Miracle Phantom is available in Gloss Black and Satin Black. Choose the look you prefer.', 'Yes. Roofs, mirrors, and trims are the most popular Phantom installs.', 'Yes. A certified installer can remove the film cleanly, leaving your original paint untouched.'],   /* V232: 2번째 답변 추가(사용자 제공 문구) */
    cardCap: 'Black PPF · Black',
    cardDesc: 'The deepest black PPF, with an elegant, strikingly dark finish in gloss or satin.'
  },
  {
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (Miracle Clear Satin과 동일) */
    slug: 'miracle-colorshield', sixAcc: true, sixMedia: [ { src: 'media/product-03.jpg', type: 'image', pos: '50% 70%', alt: 'Miracle ColorShield colour film on a car' }, AMBIENT_HEAL, { src: 'media/colorshield/uv-and-yellowing-protection.mp4', type: 'video', poster: 'media/colorshield/uv-and-yellowing-protection-poster.webp', pos: '28% 50%', alt: 'Red sports car and a green matte car parked in the sun by a pool' }, { src: 'media/colorshield/paint-like-appearance.mp4', type: 'video', poster: 'media/colorshield/paint-like-appearance-poster.webp', pos: '50% 50%', alt: 'Glossy black car roofline with sharp light reflections' }, null, { src: 'media/colorshield/made-for-wet-install.mp4', type: 'video', poster: 'media/colorshield/made-for-wet-install-poster.webp', pos: '50% 45%', alt: 'Installer washing a black car front end with a hose and brush during a wet install' } ], gallery: ['media/colorshield-gallery-01.jpg','media/colorshield-gallery-02.jpg','media/colorshield-gallery-03.jpg','media/colorshield-gallery-04.jpg','media/colorshield-gallery-05.jpg','media/colorshield-gallery-06.jpg','media/colorshield-gallery-07.jpg'],   /* V226: 첨부 이미지 7장(Frame_120–126) 원본 그대로 */
    galleryAlt: ['Yellow Porsche 911 with its door open, parked on a rooftop','Close-up of the Porsche crest on a light blue hood','Red Lamborghini Huracan Spyder on a white rooftop','Green Lamborghini Huracan EVO, rear wheel and side vent close-up','Orange Lamborghini Urus headlight at night in a neon-lit street','Red Ferrari F8 Tributo in front of red garage doors','Teal Koenigsegg rear wing, diffuser and Miracle Coat lettering, close-up at a show'],
    views:[[.55,.65,1],[.45,.63,2.2],[.65,.67,2.4],[.82,.72,2.4],[.55,.62,1.6],[.55,.65,1]], crops:[{x:.65,y:.67,z:2.4,s:'tall'},{x:.55,y:.65,z:1.5,s:'wide'},{x:.82,y:.72,z:2.5,s:'sq'}], file: PFX + 'product-miracle-colorshield.html', name: 'Miracle ColorShield', type: 'PPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-colorshield',
    /* V115: Hero 애니메이션 — 프레임 이미지 120장(정방향→역방향 반복)으로 만든 영상. 이 제품 페이지에만 적용(Phantom 과 같은 방식) */
    heroAnim: { poster: 'media/colorshield-hero-poster.jpg', posterM: 'media/colorshield-hero-poster-720p.jpg', webm: 'media/colorshield-hero-1920.webm', mp4: 'media/colorshield-hero-1920.mp4', webmM: 'media/colorshield-hero-720p.webm', mp4M: 'media/colorshield-hero-720p.mp4' },
    catLabel: 'Color PPF', tag: 'Color · Gen 2',
    img: 'media/product-03.jpg', heroPos: '50% 76%', whyPos: '50% 70%',   /* Main 의 매칭: PRODUCT-05(ColorShield) → product-03.jpg */
    sub: 'Protect with Style',
    lede: 'Over 200 colors in solid gloss, pearl, metallic, satin, matte, and special finishes, with real paint protection built in.', /* [예시] */
    finishes: ['Solid gloss', 'Pearl', 'Metallic', 'Satin', 'Matte', 'Special'],
    whyEyebrow: 'Why Miracle ColorShield', whyTitle: 'Color that protects.',
    whys: [
      { t: 'Color consistency, every batch', d: 'Holds a 99.9% color match (ΔE<1) from batch to batch, so a panel replaced years later is nearly impossible to tell apart.' },
      { t: 'Ambient self-healing', d: 'Minor scratches and swirl marks disappear with warmth, around 86°F.' },
      { t: 'UV and yellowing protection', d: 'Like every MiracleCoat film, it blocks harmful UV rays so the film resists yellowing and your paint resists fading.' },
      { t: 'Paint-like appearance', d: 'No orange peel, haze, or tint. Many finishes are inspired by popular OEM colors.' },
      { t: 'Water-based adhesive', d: null },
      { t: 'Made for wet install', d: 'Rated the easiest color PPF to install when wet.' }
    ],
    specs: [
      { l: 'Thickness', v: '7.5 mil', n: 'Wet install' },
      { l: 'Colors', v: '200+', n: 'Gloss · Pearl · Metallic · Satin · Matte · Special' },
      { l: 'Color consistency', v: '99.9%', n: 'ΔE<1 batch to batch' },
      { l: 'Warranty', v: '10 years', n: 'Registered by your installer' }
    ],
    cmpTitle: 'A new color. Real protection.', cmpDesc: 'Pick a color and drag to turn the car. Unlike vinyl, it stops rock chips and heals scratches.', colorShift: { lib: 'assets/cs3d.js', model: 'assets/cs3d-model.js', start: 'MC1020', alt: 'A 3D SUV in the selected ColorShield film color. Drag left or right to rotate.', groupLabel: 'Choose a color', loading: 'Loading 3D model', hint: 'Colors shown are a selection of representative examples and do not represent the complete color range.\nImages are for illustrative purposes only. Please refer to the physical swatch book for actual color references.', colors: [{"code":"MC1000","name":"Crystal White","hex":"#E1E6DC","finish":"gloss"},{"code":"MC1001","name":"White","hex":"#E4E6E0","finish":"gloss"},{"code":"MC1002","name":"White Metallic","hex":"#EDF0EC","finish":"metallic"},{"code":"MC1003","name":"Milk White","hex":"#EEF4F4","finish":"gloss"},{"code":"MC1004","name":"Starlight White","hex":"#C8D9ED","finish":"pearl"},{"code":"MC1010","name":"Champagne","hex":"#EFD4B4","finish":"gloss"},{"code":"MC1011","name":"Vanilla Latte","hex":"#E0C18F","finish":"gloss"},{"code":"MC1012","name":"Mango Wood","hex":"#DAAF68","finish":"gloss"},{"code":"MC1013","name":"Ivory Gold","hex":"#DAAF59","finish":"metallic"},{"code":"MC1014","name":"Baby Pink","hex":"#EDE7EF","finish":"gloss"},{"code":"MC1015","name":"Nude Pink","hex":"#F1BBAD","finish":"gloss"},{"code":"MC1016","name":"Princess Pink","hex":"#EDC5C9","finish":"gloss"},{"code":"MC1017","name":"Dragonfruit","hex":"#D3B3CA","finish":"metallic"},{"code":"MC1018","name":"Coffee Metallic","hex":"#AF99DB","finish":"metallic"},{"code":"MC1020","name":"Dragon Plum","hex":"#DF2E68","finish":"gloss"},{"code":"MC1021","name":"Royal Burgundy","hex":"#AC2C5D","finish":"gloss"},{"code":"MC1022","name":"Italian Red","hex":"#C70E0E","finish":"gloss"},{"code":"MC1023","name":"Ruby Metallic","hex":"#BC0E29","finish":"metallic"},{"code":"MC1024","name":"Sinanju Red","hex":"#B72D3A","finish":"gloss"},{"code":"MC1025","name":"Red Coral","hex":"#B53F4F","finish":"metallic"},{"code":"MC1026","name":"Sangria","hex":"#873C46","finish":"gloss"},{"code":"MC1030","name":"Tangerine Orange","hex":"#E5620E","finish":"gloss"},{"code":"MC1031","name":"Orange Metallic","hex":"#F85A00","finish":"metallic"},{"code":"MC1032","name":"Orange Fire","hex":"#E9261C","finish":"gloss"},{"code":"MC1035","name":"Submarine Yellow","hex":"#F3C100","finish":"gloss"},{"code":"MC1040","name":"Tiffany Fireworks","hex":"#7EEDE4","finish":"pearl"},{"code":"MC1041","name":"Army Green","hex":"#A4A897","finish":"gloss"},{"code":"MC1042","name":"Grand Prix Green","hex":"#749B4B","finish":"gloss"},{"code":"MC1043","name":"Moss Green","hex":"#69A786","finish":"gloss"},{"code":"MC1044","name":"Sprite Gray","hex":"#719199","finish":"metallic"},{"code":"MC1045","name":"Pear Green","hex":"#BFE701","finish":"gloss"},{"code":"MC1046","name":"Lime Green","hex":"#A7ECB6","finish":"gloss"},{"code":"MC1047","name":"Leaf Green","hex":"#66DC15","finish":"gloss"},{"code":"MC1048","name":"Pastel Green","hex":"#66D45A","finish":"gloss"},{"code":"MC1049","name":"Pastel Blue","hex":"#AAEBE3","finish":"gloss"},{"code":"MC1050","name":"Mint Blue","hex":"#5FEAD3","finish":"gloss"},{"code":"MC1051","name":"Miracle Blue","hex":"#4BE5E1","finish":"gloss"},{"code":"MC1052","name":"Pine Green","hex":"#115A60","finish":"gloss"},{"code":"MC1055","name":"Pearl Khaki","hex":"#7C9963","finish":"pearl"},{"code":"MC1056","name":"Khaki Metallic","hex":"#5D7D68","finish":"metallic"},{"code":"MC1057","name":"Verdita","hex":"#26444F","finish":"metallic"},{"code":"MC1058","name":"Dark Emerald","hex":"#30393C","finish":"metallic"},{"code":"MC1059","name":"Midnight Green","hex":"#42454C","finish":"gloss"},{"code":"MC1062","name":"Malachite","hex":"#1A7671","finish":"metallic"},{"code":"MC1064","name":"SSB Blue","hex":"#8BBCF2","finish":"gloss"},{"code":"MC1065","name":"Igloo","hex":"#A7D6E9","finish":"pearl"},{"code":"MC1069","name":"Dark Teal","hex":"#0094CA","finish":"gloss"},{"code":"MC1070","name":"Nardo Blue","hex":"#77A2D3","finish":"gloss"},{"code":"MC1071","name":"Neptune Blue","hex":"#6093C2","finish":"metallic"},{"code":"MC1073","name":"Blue Velvet","hex":"#283764","finish":"metallic"},{"code":"MC1075","name":"Tanzanite","hex":"#2E367A","finish":"metallic"},{"code":"MC1076","name":"Electric Blue","hex":"#1A4A94","finish":"metallic"},{"code":"MC1077","name":"Blue Moonlight","hex":"#0069E4","finish":"metallic"},{"code":"MC1078","name":"Sapphire","hex":"#0050B7","finish":"metallic"},{"code":"MC1079","name":"Dory Blue","hex":"#005EA8","finish":"metallic"},{"code":"MC1080","name":"Deep Teal","hex":"#1A5375","finish":"metallic"},{"code":"MC1081","name":"Aegir Blue","hex":"#38A5DC","finish":"metallic"},{"code":"MC1082","name":"Gunmetal","hex":"#8499B0","finish":"metallic"},{"code":"MC1084","name":"Steel Blue","hex":"#9ACAF1","finish":"pearl"},{"code":"MC1085","name":"Pastel Purple","hex":"#9EB0E1","finish":"gloss"},{"code":"MC1086","name":"Unicorn Purple","hex":"#BFBFF0","finish":"pearl"},{"code":"MC1087","name":"Wild Orchid","hex":"#9181E8","finish":"gloss"}] }, cmpA: 'Factory',
    finishPick: { dir: 'media/agera-frames/', n: 150, w: 1920, h: 1200, alt: 'Koenigsegg Agera in black, shown from Gloss to Matte', groupLabel: 'Choose a finish', opts: [{key:'gloss',label:'GLOSS'},{key:'matte',label:'MATTE'}], edge: [0.1169, 0.1224, 0.1279, 0.1334, 0.1388, 0.1443, 0.1498, 0.1552, 0.1607, 0.1662, 0.1717, 0.1771, 0.1826, 0.1881, 0.1935, 0.199, 0.2045, 0.21, 0.2154, 0.2209, 0.2264, 0.2318, 0.2373, 0.2428, 0.2482, 0.2537, 0.2592, 0.2647, 0.2701, 0.2756, 0.2811, 0.2865, 0.292, 0.2975, 0.303, 0.3084, 0.3139, 0.3194, 0.3248, 0.3303, 0.3358, 0.3413, 0.3467, 0.3522, 0.3577, 0.3631, 0.3686, 0.3741, 0.3796, 0.385, 0.3905, 0.396, 0.4014, 0.4069, 0.4124, 0.4178, 0.4233, 0.4288, 0.4343, 0.4397, 0.4452, 0.4507, 0.4561, 0.4616, 0.4671, 0.4726, 0.478, 0.4835, 0.489, 0.4944, 0.4999, 0.5054, 0.5109, 0.5163, 0.5218, 0.5273, 0.5327, 0.5382, 0.5437, 0.5492, 0.5546, 0.5601, 0.5656, 0.571, 0.5765, 0.582, 0.5875, 0.5929, 0.5984, 0.6039, 0.6093, 0.6148, 0.6203, 0.6257, 0.6312, 0.6367, 0.6422, 0.6476, 0.6531, 0.6586, 0.664, 0.6695, 0.675, 0.6805, 0.6859, 0.6914, 0.6969, 0.7023, 0.7078, 0.7133, 0.7188, 0.7242, 0.7297, 0.7352, 0.7406, 0.7461, 0.7516, 0.7571, 0.7625, 0.768, 0.7735, 0.7789, 0.7844, 0.7899, 0.7953, 0.8008, 0.8063, 0.8118, 0.8172, 0.8227, 0.8282, 0.8336, 0.8391, 0.8446, 0.8501, 0.8555, 0.861, 0.8665, 0.8719, 0.8774, 0.8829, 0.8884, 0.8938, 0.8993, 0.9048, 0.9102, 0.9157, 0.9212, 0.9267, 0.9321] },
    faq: ['Gloss or satin, which should I pick?', 'Can I do just the roof?', 'Is it removable?'],
    faqA: ['Miracle Phantom is available in Gloss Black and Satin Black. Choose the look you prefer.', 'Yes. Roofs, mirrors, and trims are the most popular Phantom installs.', 'Yes. A certified installer can remove the film cleanly, leaving your original paint untouched.'],   /* V232: 2번째 답변 추가(사용자 제공 문구) */
    cardCap: 'Color PPF · Black',
    cardDesc: 'The deepest black PPF, with an elegant, strikingly dark finish in gloss or satin.'
  },
  {
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (Miracle Clear Satin과 동일) */
    slug: 'miracle-colorshield', sixAcc: true, sixMedia: [ { src: 'media/product-03.jpg', type: 'image', pos: '50% 70%', alt: 'Miracle ColorShield colour film on a car' }, AMBIENT_HEAL, { src: 'media/colorshield/uv-and-yellowing-protection.mp4', type: 'video', poster: 'media/colorshield/uv-and-yellowing-protection-poster.webp', pos: '28% 50%', alt: 'Red sports car and a green matte car parked in the sun by a pool' }, { src: 'media/colorshield/paint-like-appearance.mp4', type: 'video', poster: 'media/colorshield/paint-like-appearance-poster.webp', pos: '50% 50%', alt: 'Glossy black car roofline with sharp light reflections' }, null, { src: 'media/colorshield/made-for-wet-install.mp4', type: 'video', poster: 'media/colorshield/made-for-wet-install-poster.webp', pos: '50% 45%', alt: 'Installer washing a black car front end with a hose and brush during a wet install' } ], gallery: ['media/colorshield-gallery-01.jpg','media/colorshield-gallery-02.jpg','media/colorshield-gallery-03.jpg','media/colorshield-gallery-04.jpg','media/colorshield-gallery-05.jpg','media/colorshield-gallery-06.jpg','media/colorshield-gallery-07.jpg'],   /* V226: 첨부 이미지 7장(Frame_120–126) 원본 그대로 */
    galleryAlt: ['Yellow Porsche 911 with its door open, parked on a rooftop','Close-up of the Porsche crest on a light blue hood','Red Lamborghini Huracan Spyder on a white rooftop','Green Lamborghini Huracan EVO, rear wheel and side vent close-up','Orange Lamborghini Urus headlight at night in a neon-lit street','Red Ferrari F8 Tributo in front of red garage doors','Teal Koenigsegg rear wing, diffuser and Miracle Coat lettering, close-up at a show'],
    views:[[.55,.65,1],[.45,.63,2.2],[.65,.67,2.4],[.82,.72,2.4],[.55,.62,1.6],[.55,.65,1]], crops:[{x:.65,y:.67,z:2.4,s:'tall'},{x:.55,y:.65,z:1.5,s:'wide'},{x:.82,y:.72,z:2.5,s:'sq'}], file: PFX + 'product-miracle-colorshield.html', name: 'Miracle ColorShield', type: 'PPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-colorshield',
    /* V115: Hero 애니메이션 — 프레임 이미지 120장(정방향→역방향 반복)으로 만든 영상. 이 제품 페이지에만 적용(Phantom 과 같은 방식) */
    heroAnim: { poster: 'media/colorshield-hero-poster.jpg', posterM: 'media/colorshield-hero-poster-720p.jpg', webm: 'media/colorshield-hero-1920.webm', mp4: 'media/colorshield-hero-1920.mp4', webmM: 'media/colorshield-hero-720p.webm', mp4M: 'media/colorshield-hero-720p.mp4' },
    catLabel: 'Color PPF', tag: 'Color · Gen 2',
    img: 'media/product-03.jpg', heroPos: '50% 76%', whyPos: '50% 70%',   /* Main 의 매칭: PRODUCT-05(ColorShield) → product-03.jpg */
    sub: 'Protect with Style',
    lede: 'Over 200 colors in solid gloss, pearl, metallic, satin, matte, and special finishes, with real paint protection built in.', /* [예시] */
    finishes: ['Solid gloss', 'Pearl', 'Metallic', 'Satin', 'Matte', 'Special'],
    whyEyebrow: 'Why Miracle ColorShield', whyTitle: 'Color that protects.',
    whys: [
      { t: 'Color consistency, every batch', d: 'Holds a 99.9% color match (ΔE<1) from batch to batch, so a panel replaced years later is nearly impossible to tell apart.' },
      { t: 'Ambient self-healing', d: 'Minor scratches and swirl marks disappear with warmth, around 86°F.' },
      { t: 'UV and yellowing protection', d: 'Like every MiracleCoat film, it blocks harmful UV rays so the film resists yellowing and your paint resists fading.' },
      { t: 'Paint-like appearance', d: 'No orange peel, haze, or tint. Many finishes are inspired by popular OEM colors.' },
      { t: 'Water-based adhesive', d: null },
      { t: 'Made for wet install', d: 'Rated the easiest color PPF to install when wet.' }
    ],
    specs: [
      { l: 'Thickness', v: '7.5 mil', n: 'Wet install' },
      { l: 'Colors', v: '200+', n: 'Gloss · Pearl · Metallic · Satin · Matte · Special' },
      { l: 'Color consistency', v: '99.9%', n: 'ΔE<1 batch to batch' },
      { l: 'Warranty', v: '10 years', n: 'Registered by your installer' }
    ],
    cmpTitle: 'A new color. Real protection.', cmpDesc: 'Pick a color and drag to turn the car. Unlike vinyl, it stops rock chips and heals scratches.', colorShift: { lib: 'assets/cs3d.js', model: 'assets/cs3d-model.js', start: 'MC1020', alt: 'A 3D SUV in the selected ColorShield film color. Drag left or right to rotate.', groupLabel: 'Choose a color', loading: 'Loading 3D model', hint: 'Colors shown are a selection of representative examples and do not represent the complete color range.\nImages are for illustrative purposes only. Please refer to the physical swatch book for actual color references.', colors: [{"code":"MC1000","name":"Crystal White","hex":"#E1E6DC","finish":"gloss"},{"code":"MC1001","name":"White","hex":"#E4E6E0","finish":"gloss"},{"code":"MC1002","name":"White Metallic","hex":"#EDF0EC","finish":"metallic"},{"code":"MC1003","name":"Milk White","hex":"#EEF4F4","finish":"gloss"},{"code":"MC1004","name":"Starlight White","hex":"#C8D9ED","finish":"pearl"},{"code":"MC1010","name":"Champagne","hex":"#EFD4B4","finish":"gloss"},{"code":"MC1011","name":"Vanilla Latte","hex":"#E0C18F","finish":"gloss"},{"code":"MC1012","name":"Mango Wood","hex":"#DAAF68","finish":"gloss"},{"code":"MC1013","name":"Ivory Gold","hex":"#DAAF59","finish":"metallic"},{"code":"MC1014","name":"Baby Pink","hex":"#EDE7EF","finish":"gloss"},{"code":"MC1015","name":"Nude Pink","hex":"#F1BBAD","finish":"gloss"},{"code":"MC1016","name":"Princess Pink","hex":"#EDC5C9","finish":"gloss"},{"code":"MC1017","name":"Dragonfruit","hex":"#D3B3CA","finish":"metallic"},{"code":"MC1018","name":"Coffee Metallic","hex":"#AF99DB","finish":"metallic"},{"code":"MC1020","name":"Dragon Plum","hex":"#DF2E68","finish":"gloss"},{"code":"MC1021","name":"Royal Burgundy","hex":"#AC2C5D","finish":"gloss"},{"code":"MC1022","name":"Italian Red","hex":"#C70E0E","finish":"gloss"},{"code":"MC1023","name":"Ruby Metallic","hex":"#BC0E29","finish":"metallic"},{"code":"MC1024","name":"Sinanju Red","hex":"#B72D3A","finish":"gloss"},{"code":"MC1025","name":"Red Coral","hex":"#B53F4F","finish":"metallic"},{"code":"MC1026","name":"Sangria","hex":"#873C46","finish":"gloss"},{"code":"MC1030","name":"Tangerine Orange","hex":"#E5620E","finish":"gloss"},{"code":"MC1031","name":"Orange Metallic","hex":"#F85A00","finish":"metallic"},{"code":"MC1032","name":"Orange Fire","hex":"#E9261C","finish":"gloss"},{"code":"MC1035","name":"Submarine Yellow","hex":"#F3C100","finish":"gloss"},{"code":"MC1040","name":"Tiffany Fireworks","hex":"#7EEDE4","finish":"pearl"},{"code":"MC1041","name":"Army Green","hex":"#A4A897","finish":"gloss"},{"code":"MC1042","name":"Grand Prix Green","hex":"#749B4B","finish":"gloss"},{"code":"MC1043","name":"Moss Green","hex":"#69A786","finish":"gloss"},{"code":"MC1044","name":"Sprite Gray","hex":"#719199","finish":"metallic"},{"code":"MC1045","name":"Pear Green","hex":"#BFE701","finish":"gloss"},{"code":"MC1046","name":"Lime Green","hex":"#A7ECB6","finish":"gloss"},{"code":"MC1047","name":"Leaf Green","hex":"#66DC15","finish":"gloss"},{"code":"MC1048","name":"Pastel Green","hex":"#66D45A","finish":"gloss"},{"code":"MC1049","name":"Pastel Blue","hex":"#AAEBE3","finish":"gloss"},{"code":"MC1050","name":"Mint Blue","hex":"#5FEAD3","finish":"gloss"},{"code":"MC1051","name":"Miracle Blue","hex":"#4BE5E1","finish":"gloss"},{"code":"MC1052","name":"Pine Green","hex":"#115A60","finish":"gloss"},{"code":"MC1055","name":"Pearl Khaki","hex":"#7C9963","finish":"pearl"},{"code":"MC1056","name":"Khaki Metallic","hex":"#5D7D68","finish":"metallic"},{"code":"MC1057","name":"Verdita","hex":"#26444F","finish":"metallic"},{"code":"MC1058","name":"Dark Emerald","hex":"#30393C","finish":"metallic"},{"code":"MC1059","name":"Midnight Green","hex":"#42454C","finish":"gloss"},{"code":"MC1062","name":"Malachite","hex":"#1A7671","finish":"metallic"},{"code":"MC1064","name":"SSB Blue","hex":"#8BBCF2","finish":"gloss"},{"code":"MC1065","name":"Igloo","hex":"#A7D6E9","finish":"pearl"},{"code":"MC1069","name":"Dark Teal","hex":"#0094CA","finish":"gloss"},{"code":"MC1070","name":"Nardo Blue","hex":"#77A2D3","finish":"gloss"},{"code":"MC1071","name":"Neptune Blue","hex":"#6093C2","finish":"metallic"},{"code":"MC1073","name":"Blue Velvet","hex":"#283764","finish":"metallic"},{"code":"MC1075","name":"Tanzanite","hex":"#2E367A","finish":"metallic"},{"code":"MC1076","name":"Electric Blue","hex":"#1A4A94","finish":"metallic"},{"code":"MC1077","name":"Blue Moonlight","hex":"#0069E4","finish":"metallic"},{"code":"MC1078","name":"Sapphire","hex":"#0050B7","finish":"metallic"},{"code":"MC1079","name":"Dory Blue","hex":"#005EA8","finish":"metallic"},{"code":"MC1080","name":"Deep Teal","hex":"#1A5375","finish":"metallic"},{"code":"MC1081","name":"Aegir Blue","hex":"#38A5DC","finish":"metallic"},{"code":"MC1082","name":"Gunmetal","hex":"#8499B0","finish":"metallic"},{"code":"MC1084","name":"Steel Blue","hex":"#9ACAF1","finish":"pearl"},{"code":"MC1085","name":"Pastel Purple","hex":"#9EB0E1","finish":"gloss"},{"code":"MC1086","name":"Unicorn Purple","hex":"#BFBFF0","finish":"pearl"},{"code":"MC1087","name":"Wild Orchid","hex":"#9181E8","finish":"gloss"}] }, cmpA: 'Factory',
    faq: ['How is it different from a vinyl wrap?', 'Can I see colors in person?', 'Can I go back to my original color?'],
    faqA: ['Unlike vinyl, ColorShield is real paint protection film. It stops rock chips and heals minor scratches, with a paint-like finish and no orange peel, haze or tint.', 'Yes. Certified installers carry the ColorShield swatch book, the most accurate way to see each color.', 'Yes. A certified installer can remove the film cleanly, leaving your original paint untouched.'],   /* V223: 2번째 답변은 확인 가능한 자료가 없어 비워 둠 */
    cardCap: 'Color PPF · Color · Gen 2',
    cardDesc: 'Over 200 colors in solid gloss, pearl, metallic, satin, matte, and special finishes, with real paint protection built in.'
  },
  {
    lightFlow: true,   /* V223: Gallery · See the difference 를 Why 섹션과 같은 밝은 배경으로 (Miracle Clear Satin과 동일) */
    slug: 'miracle-vision', beforeAfter: true, sixAcc: true, sixMedia: [ { src: 'media/product-06.jpg', type: 'image', pos: '50% 55%', alt: 'Miracle Vision windshield film' }, { src: 'media/vision-water-repelling.mp4', type: 'video', poster: 'media/vision-water-repelling-poster.webp', pos: '50% 62%', alt: 'Rain droplets beading on a car windshield as the wiper passes' }, AMBIENT_HEAL, { src: 'media/vision-uv-resistant.jpg', type: 'image', pos: '50% 48%', alt: 'Porsche crest embossed on a tan leather seat, seen through sunlit glass' } ], views:[[.55,.55,1],[.6,.42,2.2],[.45,.65,2.2],[.7,.62,2.2],[.55,.5,1.5],[.55,.55,1]], crops:[{x:.55,y:.6,z:1.8,s:'tall'},{x:.55,y:.58,z:1.4,s:'wide'},{x:.45,y:.65,z:2.5,s:'sq'}], file: PFX + 'product-miracle-vision.html', name: 'Miracle Vision', type: 'GPF',
    official: 'https://www.miraclecoat-usa.com/product/miracle-vision',
    /* V115: Hero 애니메이션 — Phantom·ColorShield 와 같은 방식. 이 제품 페이지에만 적용 */
    heroAnim: { poster: 'media/vision-hero-poster.jpg', posterM: 'media/vision-hero-poster-720p.jpg', webm: 'media/vision-hero-1920.webm', mp4: 'media/vision-hero-1920.mp4', webmM: 'media/vision-hero-720p.webm', mp4M: 'media/vision-hero-720p.mp4' },
    catLabel: 'Windshield PPF', tag: null,
    img: 'media/product-06.jpg', heroPos: '50% 60%', whyPos: '50% 55%',
    sub: 'Engineered for the Extreme',
    lede: 'A nearly invisible film for your windshield, with UV resistance, self-healing, and a water-repelling finish.', /* [예시] */
    finishes: [],
    whyEyebrow: 'Why Miracle Vision', whyTitle: 'Engineered for the extreme.',
    whys: [
      { t: 'Nearly invisible', d: 'Crystal-clear film for true color visibility.' },
      { t: 'Water-repelling', d: 'A hydrophobic finish that repels water from the glass.' },
      { t: 'Self-healing', d: 'Light scratches heal when heat is applied.' },
      { t: 'UV resistant', d: 'A UV-resistant film for everyday sun exposure on your windshield.' }
    ],
    specs: [
      { l: 'Thickness', v: '6.5 mil' },
      { l: 'Finish', v: 'Clear', n: 'High gloss' },
      { l: 'Use', v: 'Windshield', n: 'Glass protection film' },
      { l: 'Warranty', v: '1 year', n: 'Registered by your installer' }
    ],
    /* V223: Gallery 는 첨부 이미지 3장(Frame_118·116·117)으로 교체. 기존 crops 는 데이터에 남기되 Gallery 에는 표시되지 않음 */
    gallery: ['media/vision-gallery-01.jpg','media/vision-gallery-02.jpg','media/vision-gallery-03.jpg'],
    galleryAlt: ['Dark blue Bugatti Chiron with light blue stripes, front three-quarter view parked by a brick building','Dark blue Bugatti Chiron with light blue stripes, front view from above','Close-up of a Bugatti W16 engine cover with carbon-fibre weave and logo'],
    cmpTitle: 'Clear view, in any weather.', cmpDesc: 'Drag to compare a bare windshield and one with Miracle Vision.', cmpA: 'Without',
    faq: ['Will it affect my view or sensors?', 'Does it work with wipers?', 'How long does it last?'],
    faqA: [null, null, 'Miracle Vision is covered by a 1-year warranty, registered by your certified installer.'],   /* V223: 1·2번째 답변은 확인 가능한 자료가 없어 비워 둠 */
    cardCap: 'Windshield PPF',
    cardDesc: 'A nearly invisible film for your windshield, with UV resistance, self-healing, and a water-repelling finish.'
  }
];
/* 공통(모든 제품) — 예시 레이아웃의 질문 3개. 답변은 제공된 자료가 없어 자리표시로 둡니다. */
window.MC_PRODUCT_COMMON = {
  faq: ['Will people be able to tell it is there?', 'What does it protect against?', 'How long does it last?'],
  faqAll: PFX + 'miraclecoat-integrated-preview.html#faq',
  compareTitle: 'Invisible, until it matters.',
  installer: { eyebrow: 'Installer Network', h2: 'Find your installer.', lede: 'Protection, completed together with professional installers.', find: PFX + 'find-installer.html', contact: PFX + 'support.html#send-message', login: 'https://www.miraclecoat-usa.com/login' },   /* [Main] 기존 Installer Network 섹션 문구·링크 그대로 */
  list: PFX + 'miraclecoat-integrated-preview.html#products'
};
