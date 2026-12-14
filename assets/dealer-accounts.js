/* ═════ Dealer 계정별 데이터 (V223) — 목업 전용 테스트 데이터 ═════
 * 계정마다 아래 항목을 따로 가집니다. 한 계정의 값이 다른 계정에 섞이지 않도록, dealer-data.js 는 로그인한 계정(세션의 profile)의
 * 항목 하나만 읽어 화면에 넘깁니다. 실제 서비스에서는 이 파일을 쓰지 않고 서버가 "로그인한 계정의 데이터만" API로 내려줘야 합니다(브라우저에 다른 계정 데이터를 두지 않음).
 * 실제 계정 정보를 받으면 계정 하나 = 객체 하나로 아래 칸을 채우면 됩니다. 아직 받지 못한 값은 임의로 채우지 않고 null 로 둡니다.
 *   user      { name, initials, shop, tier('STANDARD'|'SILVER'|'GOLD'|'PLATINUM'|'PRESTIGE'|'SIGNATURE'), member(회원번호|null), since, lifetime(전체 주문 횟수) }
 *   boxes     누적 구매 박스 수(등급 진행률 기준)        spend  누적 구매 금액(USD, 모르면 null)
 *   orders    주문 내역 {id,date,placed,status,total,lines[],items,…}   regs  Warranty 등록 내역   claims  Claims 내역
 *   attention Needs your attention 항목 [{cls:'pink|blue|gray', tag, title, meta, act, to:[페이지키, '#해시'], detail}]
 * Tier별 혜택·구매 조건과 제품·마케팅 자료는 계정과 무관한 공통 정책이라 dealer-data.js 의 tiers 에 있습니다. */
window.MC_ACCOUNTS = {
  /* 기존 우수 딜러 테스트 계정 — 이력이 많은 Platinum (기존 화면 그대로) */
  platinum: {
    label: 'Existing dealer (Platinum, has history)',
    user: {name:'Jamie', initials:'JL', shop:'[Shop name]', tier:'PLATINUM', member:'M-10482', since:'Mar 2024', lifetime:38},
    boxes: 74, spend: null,
    orders: [
    {id:'10601', date:'Nov 10, 2026', placed:'Nov 10, 2026', status:'Processing', total:2550.37, lines:[
       {pid:'cs', q:1, sub:'MC1051 · Miracle Blue', amt:998}, {pid:'coat', q:2, sub:'60" × 50\' roll', amt:1358}], items:'Miracle ColorShield ×1, Miracle Clear 8mil ×2', otherCharges:true},
    {id:'10593', date:'Nov 9, 2026',  placed:'Nov 9, 2026', status:'Shipped', total:2394, lines:[{pid:'phantom', q:3, sub:'60" × 50\' roll', amt:2394}], items:'Miracle Phantom ×3', received:'Nov 10, 2026', arrives:'Thu, Nov 12'},
    {id:'10571', date:'Nov 2, 2026',  placed:'Nov 2, 2026', status:'Delivered', total:1596, lines:[{pid:'m', q:2, sub:'60" × 50\' roll', amt:1596}], items:'Miracle Clear Satin ×2'},
    {id:'10540', date:'Oct 24, 2026', placed:'Oct 24, 2026', status:'Delivered', total:3992, lines:[{pid:'cs', q:4, sub:'60" × 59\' roll', amt:3992}], items:'Miracle ColorShield ×4'},
    {id:'10512', date:'Oct 15, 2026', placed:'Oct 15, 2026', status:'Delivered', total:679, lines:[{pid:'coat', q:1, sub:'60" × 50\' roll', amt:679}], items:'Miracle Clear 8mil ×1'},
    {id:'10488', date:'Oct 3, 2026',  placed:'Oct 3, 2026', status:'Delivered', total:949, lines:[{pid:'vision', q:1, sub:'47.2" × 50\' roll', amt:949}], items:'Miracle Vision ×1'}
  ],
    regs: [
    {veh:'2025 Tesla Model Y', cust:'Alex Kim',     film:'Miracle Clear 8mil', vin:'48213', inst:'Nov 8, 2026',  status:'Active', card:'48213', barcode:'MC-COAT-2410-0882', panels:'Front bumper, Hood, Front left fender, Front right fender', until:'Nov 8, 2036'},
    {veh:'2024 BMW M3',        cust:'Dana Ortiz',   film:'Miracle ColorShield · MC1020', vin:'90317', inst:'Nov 6, 2026', status:'Claim open', card:'47990', panels:'Full body'},
    {veh:'2026 Porsche 911',   cust:'Chris Park',   film:'Miracle Clear Satin', vin:'11842', inst:'Nov 3, 2026',  status:'Active'},
    {veh:'2025 Rivian R1S',    cust:'Morgan Lee',   film:'Miracle Vision', vin:'66021', inst:'Oct 30, 2026', status:'Active'},
    {veh:'2023 Ford Bronco',   cust:'Sam Rivera',   film:'Miracle Phantom · Satin', vin:'30875', inst:'Oct 27, 2026', status:'Active'},
    {veh:'2026 Lucid Air',     cust:'Taylor Wong',  film:'Miracle Clear 8mil', vin:'72214', inst:'Oct 21, 2026', status:'Active'},
    {veh:'2024 Audi RS6',      cust:'Jordan Hale',  film:'Miracle Clear 8mil, Miracle Vision', vin:'55190', inst:'Oct 14, 2026', status:'Active'}
  ],
    claims: [
    {ref:'D-2041', type:'Defect',   about:'Miracle Phantom · order #10593 · 6 ft lines', date:'Nov 10', status:'Info needed', cls:'pink', stage:2,
      msg:'Thanks for the video. We need a photo of the inner roll barcode to match this roll to its production run.', ask:'Upload a clear photo of the inner roll barcode to continue.'},
    {ref:'W-1187', type:'Warranty', about:'2024 BMW M3 · …90317 · bubbling, driver door', date:'Nov 9', status:'In review', cls:'amber', stage:2},
    {ref:'D-2016', type:'Defect',   about:'Miracle Clear Satin · order #10571 · 3 ft debris', date:'Nov 4', status:'Return label sent', cls:'blue', stage:3},
    {ref:'D-1980', type:'Defect',   about:'Miracle ColorShield · order #10540 · 4 ft dimples', date:'Oct 28', status:'Approved', cls:'green', stage:4},
    {ref:'D-1952', type:'Defect',   about:'Miracle Clear 8mil · order #10512 · glue lines', date:'Oct 19', status:'Declined', cls:'gray', stage:4}
  ],
    attention: [
      {cls:'pink', tag:'Action needed', title:'Add a photo to defect report D-2041', meta:'Claims · Inner roll barcode', act:'Add photo', to:['claims','#mine:D-2041'], detail:'Defect report <b>D-2041</b>: add a photo of the inner roll barcode.'},
      {cls:'blue', tag:'Shipped', title:'Order #10593 is on the way', meta:'Arrives Thu, Nov 12', act:'Track order', to:['orders','#10593'], detail:'Order <b>#10593</b> arrives Thu, Nov 12.'},
      {cls:'gray', tag:'Reminder', title:'Register every install', meta:'Warranty', act:'Register', to:['register',''], detail:'Register every install, partials too. Only registered cars are covered.'}
    ]
  },
  /* 신규 가입 딜러 테스트 계정 — 가입 직후 초기 상태(이력·실적·혜택 없음) */
  new: {
    label: 'New dealer (just signed up, no history)',
    user: {name:'Casey', initials:'CN', shop:'[Shop name]', tier:'STANDARD', member:null, since:'Nov 10, 2026', lifetime:0},
    boxes: 0, spend: 0,
    orders: [], regs: [], claims: [],
    attention: [
      {cls:'blue', tag:'Get started', title:'Place your first order', meta:'Shop · Standard pricing', act:'Shop films', to:['shop',''], detail:'Browse the lineup and place your first order. Orders, shipping updates and invoices will appear under Orders.'},
      {cls:'gray', tag:'Reminder', title:'Register every install', meta:'Warranty', act:'How it works', to:['register',''], detail:'Register every install, partials too. Only registered cars are covered.'},
      {cls:'gray', tag:'Setup', title:'Complete your shop profile', meta:'My account', act:'Open profile', to:['account','#profile'], detail:'Add your shop details and choose whether to appear in the installer map listing.'}
    ]
  }
};
