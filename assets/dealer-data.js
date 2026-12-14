/* Dealer area mock data (V223) — 영상에 보인 값만 사용. 보이지 않은 값은 null/빈칸으로 두고 README의 "확인 필요"에 기록. */
window.MCD = (function(){
  var TODAY = new Date(2026,10,10);
  /* V223: 로그인한 계정(세션의 profile)의 데이터만 사용합니다. 세션이 없거나 알 수 없는 값이면 기존 Platinum 계정. */
  var ACCS = window.MC_ACCOUNTS || {}, PROFILE = 'platinum';
  try { var S0 = JSON.parse(sessionStorage.getItem('mcDealerSession') || 'null'); if (S0 && S0.profile && ACCS[S0.profile]) PROFILE = S0.profile; } catch (e) {}
  var ACC = ACCS[PROFILE] || {user:{}, orders:[], regs:[], claims:[], attention:[], boxes:0, spend:null};
  /* Tier 정책(계정 공통): min = 등급 진입에 필요한 누적 박스, off = 롤당 할인액(USD, 'Up to'). 값은 기존 표시 문구에서 옮긴 것이며 정책을 바꾸지 않았습니다. */
  var TIERS = [{n:'STANDARD',d:'0 boxes',o:'—',min:0,off:0},{n:'SILVER',d:'10+',o:'Up to $100',min:10,off:100},{n:'GOLD',d:'25+',o:'Up to $149',min:25,off:149},{n:'PLATINUM',d:'50+',o:'Up to $200',min:50,off:200},{n:'PRESTIGE',d:'120+',o:'Up to $300',min:120,off:300},{n:'SIGNATURE',d:'Prestige + 10/mo',o:'Best price',min:null,off:null}];
  var TI = TIERS.map(function(t){ return t.n; }).indexOf(ACC.user.tier), CUR = TIERS[TI] || TIERS[0], NXT = TIERS[TI + 1] || null;
  var OFF = CUR.off || 0;
  /* V223: 제품명·카테고리·태그·스펙은 공개 웹사이트 데이터(assets/products-data.js 의 MC_PRODUCTS)를 그대로 읽습니다.
     여기에는 딜러 숍에만 있는 값(가격·정가·롤 규격·배지·이미지 자리표시)만 둡니다. 공개 사이트에 없는 값은 src 로 출처를 남깁니다. */
  var PUB = window.MC_PRODUCTS || [];
  var PFX = ((location.pathname||'').match(/([^\/]*?)dealer-[a-z-]+\.html$/)||[,'V223'])[1];   /* 공개 제품 페이지 파일명의 버전 접두어(V223product-…) */
  function pub(slug){ return PUB.filter(function(x){ return x.slug===slug; })[0] || null; }
  function thick(pb, i){ var t=pb && (pb.specs||[]).filter(function(x){ return x.l==='Thickness'; })[0]; if(!t) return null; return t.pair ? (t.pair[i||0]||{}).v||null : t.v; }
  var SHOP = [
    {id:'coat',   slug:'miracle-coat',       size:'60" × 50\'', price:679, list:879, len:50, ph:'[Miracle Clear 8mil roll]'},
    {id:'plus',   slug:'miracle-coat', variant:1, size:null,     price:749, list:949, len:null, ph:'[Miracle Clear 9mil roll]'},
    {id:'m',      slug:'miracle-m',          size:'60" × 50\'', price:798, list:998, len:50, ph:'[Miracle Clear Satin roll]'},
    {id:'phantom',slug:'miracle-phantom',    size:'60" × 50\'', price:798, list:998, len:50, ph:'[Miracle Phantom roll]'},
    {id:'cs',     slug:'miracle-colorshield',size:'60" × 59\'', price:998, list:1198, len:59, ph:'[Miracle ColorShield roll]', detail:'V322dealer-product-colorshield.html'},
    {id:'vision', slug:'miracle-vision',     size:'47.2" × 50\'', price:949, list:1149, len:50, ph:'[Miracle Vision roll]'},
    /* V322: Miracle Eternal — 가격·롤 규격이 제공되지 않아 비워 둠(price:null → 화면에 'Price to be confirmed', 장바구니 비활성). 값이 확정되면 이 줄의 size/price/list/len 만 채우면 구매 흐름이 열립니다. */
    {id:'eternal',slug:'miracle-eternal',    size:null, price:null, list:null, len:null, ph:'[Miracle Eternal roll]'}
  ];
  var products = SHOP.map(function(x){
    var pb = pub(x.slug), o = {};
    for(var k in x) o[k]=x[k];
    if(pb){
      o.pub = pb; o.cat = pb.type; o.catLabel = pb.catLabel; o.tag = x.variant ? null : (pb.tag || null);
      o.name = x.variant ? 'Miracle Clear 9mil' : (x.id==='coat' ? 'Miracle Clear 8mil' : pb.name);
      o.line = x.variant ? pb.catLabel : pb.cardCap;
      o.thick = thick(pb, x.variant?1:0);
      if (x.list) o.price = x.list - OFF;   /* 계정 등급의 롤 할인 적용(Platinum 200 → 기존 가격과 동일, Standard 는 정가) */
      o.spec = [o.thick, x.size].filter(Boolean).join(' · ');   /* V322: 값이 없는 항목은 'TBC' 대신 표시하지 않음 */
      o.link = PFX + 'product-' + pb.slug.replace('miracle-','miracle-') + '.html';
    }
    return o;
  });
  /* V223: 딜러가 전달한 제품 이미지(원본 그대로, media/dealer-shop/). Vision 파일은 Miracle_Coat.jpg 와 바이트 동일(중복)이라 적용하지 않음 → 자리표시 유지. */
  var DIR='media/dealer-shop/';
  var IMG={
    coat:   [{src:DIR+'Miracle_Coat.jpg',alt:'Miracle Clear 8mil roll beside its retail box'}],
    plus:   [{src:DIR+'Miracle_Coat.jpg',alt:'Miracle Clear 9mil roll beside its retail box'}],   /* V322: 썸네일은 Clear 8mil 과 동일 이미지 */
    m:      [{src:DIR+'Miracle_M.jpg',alt:'Miracle Clear Satin roll beside its retail box'}],
    phantom:[{src:DIR+'Miracle_Phantom_Gloss.jpg',alt:'Miracle Phantom Gloss Black roll beside its retail box',label:'Gloss Black'},{src:DIR+'Miracle_Phantom_Satin.jpg',alt:'Miracle Phantom Satin Black roll beside its retail box',label:'Satin Black'}],
    cs:     [{src:DIR+'Miracle_ColorShield.jpg',alt:'Miracle ColorShield roll in tissue wrap beside its box'}],
    vision: [{src:DIR+'Miracle_Phantom_Gloss.jpg',alt:'Miracle Vision roll beside its retail box'}],   /* V322: 썸네일은 Phantom 과 동일 이미지 */
    eternal:[{src:DIR+'Miracle_Coat.jpg',alt:'Miracle Eternal roll beside its retail box'}]   /* V322: 썸네일은 Clear 8mil 과 동일 이미지 */
  };
  products.forEach(function(p){ p.gallery=IMG[p.id]||[]; p.img=p.gallery[0]||null; });
  /* V322: ColorShield 색상 = 3D 인터랙션 작업의 원본 데이터(assets/products-data.js 의 miracle-colorshield colorShift.colors: code·name·hex·finish, 62색, 동일 순서). 이 파일에서 색을 새로 만들거나 수정하지 않습니다. */
  var CS_COLORS = (function(){ var P = window.MC_PRODUCTS || []; for (var i=0;i<P.length;i++) if (P[i].slug==='miracle-colorshield' && P[i].colorShift) return P[i].colorShift.colors || []; return []; })();
  var swatches = CS_COLORS.map(function(c){ return c.hex; });
  var MC1051 = CS_COLORS.map(function(c){ return c.code; }).indexOf('MC1051'); // 샘플 주문/장바구니가 쓰는 색(Miracle Blue)
  function line(pid, q){ var p = products.filter(function(x){return x.id===pid;})[0]; return {pid:pid, q:q, price:p.price, name:p.name}; }
  /* V223: orders / regs / claims 는 계정별 데이터(dealer-accounts.js)에서 읽습니다. */


  var adminClaims = [
    {ref:'W-1187', type:'Warranty', shop:'[Shop name] · Austin, TX', tier:'Platinum', age:'1d', status:'In review'},
    {ref:'D-2041', type:'Defect',   shop:'[Shop name] · Austin, TX', tier:'Platinum', age:'0d', status:'Info needed'},
    {ref:'D-2039', type:'Defect',   shop:'Coastal Wraps · San Diego, CA', tier:'Prestige', age:'2d', status:null},
    {ref:'D-2016', type:'Defect',   shop:'[Shop name] · Austin, TX', tier:'Platinum', age:'6d', status:'Return label sent'}
  ];
  /* V322: 딜러 마케팅 자료 — 첨부된 실제 파일 기준(media/marketing/). 설명은 각 자료에 보이는 내용만 요약했습니다.
     이미지 다운로드본은 최대 2400px JPG(원본 PNG는 4000×5000, 용량 17MB 내외라 패키지 한도 때문에 축소). */
  var MK='media/marketing/';
  var marketing = [
    {k:'Documents', n:'Installer Guide', s:'Install manual for MiracleCoat installers: installing, defects and warranty, customer aftercare, selling MiracleCoat and installer FAQ.', type:'PDF', meta:'12 pages', file:MK+'MiracleCoat_Installer_Guide.pdf', thumb:MK+'installer-guide-thumb.jpg', alt:'Cover of the MiracleCoat Installer Guide'},
    {k:'Documents', n:'Limited Warranty', s:'The limited warranty on MiracleCoat: what it covers, what it does not, and how to file a claim — for consumers and installers.', type:'PDF', meta:'2 pages · A4', file:MK+'MiracleCoat_Warranty.pdf', thumb:MK+'warranty-thumb.jpg', alt:'First page of the MiracleCoat limited warranty'},
    {k:'Brochure', n:'Dealer brochure · Inside', s:'Why choose MiracleCoat, the product lineup with specs, savings message, and Miracle Coat PPF vs Miracle ColorShield.', type:'JPG', meta:'2000 × 1414 px', file:MK+'brochure-inside.jpg', thumb:MK+'brochure-inside-thumb.jpg', alt:'Inside spread of the MiracleCoat brochure'},
    {k:'Brochure', n:'Dealer brochure · Outside', s:'Top-rated reviews, About MiracleCoat, customer quotes, how to order (QR code) and contact details.', type:'JPG', meta:'2000 × 1414 px', file:MK+'brochure-outside.jpg', thumb:MK+'brochure-outside-thumb.jpg', alt:'Outside spread of the MiracleCoat brochure'},
    {k:'Product info', n:'6-Layer Model', s:'Exploded diagram of the film’s six layers, from the protective PET cap sheet to the fast-release backing liner, with a short note on each layer.', type:'JPG', meta:'1440 × 1920 px', file:MK+'miracle-6-layer-model.jpg', thumb:MK+'miracle-6-layer-model-thumb.jpg', alt:'Exploded diagram of the six layers of MiracleCoat film'},
    {k:'Product info', n:'Protection Packages', s:'Paint protection film packages: 7.8 mil and 8.8 mil thickness, shown for partial front, full front, track package and full vehicle coverage.', type:'JPG', meta:'1055 × 1491 px', file:MK+'protection-packages.jpg', thumb:MK+'protection-packages-thumb.jpg', alt:'MiracleCoat paint protection film packages poster'},
    {k:'Product info', n:'Perfect Protection Formula', s:'Advanced self-healing technology poster: ultra gloss and clarity, nano-ceramic infused, 10-year warranty, and the damage the film protects against.', type:'JPG', meta:'1055 × 1491 px', file:MK+'protection-formula.jpg', thumb:MK+'protection-formula-thumb.jpg', alt:'Perfect Protection Formula poster showing a car with paint damage'},
    {k:'Product info', n:'Does It Yellow? Test', s:'Photo of a whiteboard test: 12 top PPF brands tested for yellowing, with the results written on the board.', type:'JPG', meta:'1320 × 1646 px', file:MK+'yellowing-test.jpg', thumb:MK+'yellowing-test-thumb.jpg', alt:'Whiteboard with yellowing test results for 12 PPF brands'},
    {k:'ColorShield', n:'Protect with Style', s:'Official ColorShield poster: a teal-wrapped car being installed — largest color selection, easiest color PPF to install, zero orange peel, self-healing and nano-ceramic infused.', type:'JPG', meta:'1440 × 1918 px', file:MK+'colorshield-protect-with-style.jpg', thumb:MK+'colorshield-protect-with-style-thumb.jpg', alt:'ColorShield poster: Protect with Style'},
    {k:'ColorShield', n:'World’s First. World’s Only.', s:'Social post (4:5): 100% color consistency — a new standard across every production batch.', type:'JPG', meta:'1920 × 2400 px', file:MK+'colorshield-100-color-consistency.jpg', thumb:MK+'colorshield-100-color-consistency-thumb.jpg', alt:'ColorShield 100% color consistency post with red sports cars'},
    {k:'ColorShield', n:'Tired of Mismatched Panels?', s:'Social post (4:5): “Your car should look like paint, not patchwork” — color consistency, paint-like look, 200+ colors, wet installation.', type:'JPG', meta:'1920 × 2400 px', file:MK+'colorshield-mismatched-panels.jpg', thumb:MK+'colorshield-mismatched-panels-thumb.jpg', alt:'ColorShield post: Tired of mismatched panels?'}
  ];
  return {TODAY:TODAY, profile:PROFILE, accountLabel:ACC.label||PROFILE, products:products, swatches:swatches, colors:CS_COLORS, MC1051:MC1051, orders:ACC.orders, regs:ACC.regs, claims:ACC.claims, attention:ACC.attention||[], adminClaims:adminClaims, marketing:marketing,
    user:ACC.user, spend:ACC.spend, off:OFF,
    tiers:TIERS,
    boxes:ACC.boxes, nextTier:NXT?NXT.n.charAt(0)+NXT.n.slice(1).toLowerCase():null, nextAt:NXT?NXT.min:null,
    support:{phone:'(626) 366-7000', email:'sales@miraclecoatusa.com', hours:'Mon–Fri 9 AM–6 PM PST'},
    instagram:'https://www.instagram.com/miraclecoat_official'};
})();
