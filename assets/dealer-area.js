/* Dealer area shell + page renderers (V223). Mock only: no server, no real data. 안내 문구는 README 참고. */
(function(){
  'use strict';
  var D = window.MCD, G = window.MCDealer || {}, W = document;
  var PAGES = {home:'V322dealer-home.html', shop:'V322dealer-shop.html', product:'V322dealer-product-colorshield.html', pinfo:'V322dealer-product.html', cart:'V322dealer-cart.html',
    orders:'V322dealer-orders.html', warranty:'V322dealer-warranty.html', register:'V322dealer-warranty-register.html', claims:'V322dealer-claims.html',
    marketing:'V322dealer-marketing.html', checkout:'V322dealer-checkout.html', account:'V322dealer-account.html', admin:'V322dealer-admin-claims.html'};
  var NAV = [['home','Home'],['shop','Shop'],['orders','Orders'],['warranty','Warranty'],['claims','Claims'],['marketing','Marketing']];
  var ACTIVE = {home:'home',shop:'shop',product:'shop','product-info':'shop',cart:'shop',checkout:'shop',orders:'orders',warranty:'warranty',register:'warranty',claims:'claims',marketing:'marketing'};
  var LOGO = 'media/miraclecoat-logo-2.png';
  var page = W.body.getAttribute('data-page');
  function $(s,r){ return (r||W).querySelector(s); }
  function $$(s,r){ return Array.prototype.slice.call((r||W).querySelectorAll(s)); }
  function esc(s){ return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function priced(p){ return p && p.price!=null; }   /* V322: 가격 미정 제품(Eternal) */
  function money(n,d){ return '$'+Number(n).toLocaleString('en-US',{minimumFractionDigits:d?2:0,maximumFractionDigits:d?2:0}); }
  function prod(id){ return D.products.filter(function(p){return p.id===id;})[0]; }
  var toastT; function toast(m){ var t=$('#dtoast'); t.textContent=m; t.classList.add('on'); clearTimeout(toastT); toastT=setTimeout(function(){t.classList.remove('on');},3200); }
  /* cart (sessionStorage; 모의) */
  var CKEY='mcDealerCart'+(D.profile==='platinum'?'':'_'+D.profile);
  function csSub(i){ var c=D.colors[i]; return c?{code:c.code,name:c.name,fin:c.finish.charAt(0).toUpperCase()+c.finish.slice(1)}:null; }
  function csReorder(sub){ for(var k=0;k<D.colors.length;k++){ if(csLabel(k)===String(sub||'')) return k; } return sub?String(sub):null; }
  function csIdx(sub){ var m=/MC\d{4}/.exec(String(sub||'')); if(!m) return null; var k=D.colors.map(function(c){return c.code;}).indexOf(m[0]); return k<0?null:k; }
  function csCustom(c){ return typeof c==='string'; }
  function csAny(c){ return csCustom(c)? c : csLabel(c); }
  function csSwatch(c){ return csCustom(c)? '#e5e5e2' : D.swatches[c]; }
  function csLabel(i){ var s=csSub(i); return s?s.code+' · '+s.name+' · '+s.fin:'Color not found'; }
  function cartSeed(){ return D.profile==='platinum' ? [{pid:'cs',q:1,color:D.MC1051},{pid:'coat',q:2,color:null}] : []; }
  function cartGet(){ try{ var c=JSON.parse(sessionStorage.getItem(CKEY)||'null'); if(!c){ c=cartSeed(); sessionStorage.setItem(CKEY,JSON.stringify(c)); } return c; }catch(e){ return cartSeed(); } }
  function cartSet(c){ try{ sessionStorage.setItem(CKEY,JSON.stringify(c)); }catch(e){} badge(); }
  function cartAdd(pid,q,color,meta){ if(!priced(prod(pid))) return; var c=cartGet(), f=c.filter(function(l){return l.pid===pid && l.color===(color==null?null:color);})[0]; if(f) f.q+=q; else { var nl={pid:pid,q:q,color:color==null?null:color}; if(meta){ nl.code=meta.code||''; nl.name=meta.name||''; } c.push(nl); } cartSet(c); }
  function badge(){ var b=$('#cartN'); if(b) b.textContent=cartGet().length; var c=$('#sideCartN'); if(c) c.textContent=cartGet().length; }
  function addMonthsYears(dstr,y){ var d=new Date(dstr); d.setFullYear(d.getFullYear()+y); return d; }
  function fmtD(d){ return d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}); }
  function parseD(s){ return new Date(s); }

  /* ───── shell (V223: Polestar Shop 구조 참고 — 로고 좌측, 텍스트 메뉴 우측, 풀폭 메가 메뉴, 검색 오버레이, 아이콘 3종) ───── */
  var ICON = {
    home:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/></svg>',
    search:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>',
    bag:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
    user:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.500-6s6.500 2 7.500 6"/></svg>',
    close:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>'
  };
  var MENU = [
    ['home','Home',PAGES.home,[]],
    ['shop','Shop',PAGES.shop,[['All Products',PAGES.shop],['Miracle Clear 8mil',PAGES.pinfo+'#coat'],['Miracle Clear Satin',PAGES.pinfo+'#m'],['Miracle Phantom',PAGES.pinfo+'#phantom'],['Miracle ColorShield',PAGES.product],['Miracle Vision',PAGES.pinfo+'#vision'],['Miracle Eternal',PAGES.pinfo+'#eternal']]],   /* V223: Orders 메뉴와 같은 구조 — All Products 아래 공식 제품명 */
    ['orders','Orders',PAGES.orders,[['All orders',PAGES.orders+'#all'],['Processing',PAGES.orders+'#processing'],['Shipped',PAGES.orders+'#shipped'],['Delivered',PAGES.orders+'#delivered']]],
    ['warranty','Warranty',PAGES.warranty,[['My registrations',PAGES.warranty],['Register a warranty',PAGES.register]]],
    ['claims','Claims',PAGES.claims,[['My claims',PAGES.claims+'#mine'],['New warranty claim',PAGES.claims+'#warranty'],['Report a film defect',PAGES.claims+'#defect']]],
    ['marketing','Marketing',PAGES.marketing,[['All materials',PAGES.marketing+'#all'],['Documents',PAGES.marketing+'#documents'],['Brochure',PAGES.marketing+'#brochure'],['Product info',PAGES.marketing+'#product'],['ColorShield',PAGES.marketing+'#colorshield']]]
  ];
  function pdetail(p){ return p.detail || PAGES.pinfo+'#'+p.id; }
  function searchIndex(){
    var X=[];
    MENU.forEach(function(m){ X.push({t:m[1],k:'Page',h:m[2]}); m[3].forEach(function(s){ X.push({t:s[0],k:m[1],h:s[1]}); }); });
    X.push({t:'My account',k:'Page',h:PAGES.account},{t:'Installer map listing',k:'Account',h:PAGES.account+'#map'});
    D.products.forEach(function(p){ X.push({t:p.name,k:'Product · '+(priced(p)?money(p.price):'Price to be confirmed'),h:pdetail(p),kw:p.line+' '+(p.catLabel||'')+' '+(p.tag||'')}); });
    allOrders().forEach(function(o){ X.push({t:'Order #'+o.id,k:'Order · '+o.status,h:PAGES.orders+'#'+o.id,kw:o.items}); });
    D.regs.forEach(function(r){ X.push({t:r.veh+' · …'+r.vin,k:'Registration',h:PAGES.warranty+'#'+r.vin,kw:r.cust+' '+r.film+' '+(r.card||'')}); });
    D.claims.forEach(function(c){ X.push({t:c.ref+' · '+c.about,k:'Claim · '+c.status,h:PAGES.claims+'#mine:'+c.ref}); });
    D.marketing.forEach(function(m){ X.push({t:m.n,k:'Marketing · '+m.k,h:PAGES.marketing+'#'+({'Documents':'documents','Brochure':'brochure','Product info':'product','ColorShield':'colorshield'}[m.k])}); });
    return X;
  }
  /* ───── TIER (V223): 시각 표현만 담당. 등급명·기준·혜택은 D.tiers/D.user 데이터를 그대로 사용 ───── */
  var TRANK=D.tiers.map(function(x){ return x.n; });
  function tcls(n){ return 't-'+String(n).toLowerCase(); }
  function tmark(n){ var r=TRANK.indexOf(n)+1,h=''; for(var i=1;i<=TRANK.length;i++) h+='<i'+(i<=r?' class="on"':'')+'></i>'; return '<span class="tm '+tcls(n)+'" aria-hidden="true">'+h+'</span>'; }
  function tcap(n){ return n.charAt(0)+n.slice(1).toLowerCase(); }
  function tcurI(){ return TRANK.indexOf(D.user.tier); }
  function tnext(){ return D.tiers[tcurI()+1]||null; }
  function tmore(){ return Math.max(0,D.nextAt-D.boxes); }
  function tchip(){ if(page==='shop') return ''; return '<a class="ptier '+tcls(D.user.tier)+'" href="'+PAGES.account+'#tiers" aria-label="Your tier: '+tcap(D.user.tier)+'">'+tmark(D.user.tier)+'<b>'+D.user.tier+'</b></a>'; }
  function tbar(){ if(page==='shop') return ''; var n=tnext(); return '<a class="pn-tierbar '+tcls(D.user.tier)+'" href="'+PAGES.account+'#tiers" aria-label="Your tier: '+tcap(D.user.tier)+'. See all tiers">'+tmark(D.user.tier)+'<b>'+D.user.tier+'</b>'+(n?'<span>'+tmore()+' boxes to '+tcap(n.n)+'</span>':'<span>Top tier</span>')+'<i aria-hidden="true">→</i></a>'; }
  function tcard(light){ var c=D.tiers[tcurI()], n=tnext(), pct=Math.min(100,D.boxes/D.nextAt*100);
    return '<aside class="tc '+tcls(c.n)+(light?' tc-l':'')+'" aria-label="Your dealer tier"><div class="tc-top"><span class="k">YOUR TIER</span><span class="tdemo" title="Demo data — not connected to a real account">Demo data</span></div>'+
      '<div class="tc-main">'+tmark(c.n)+'<div class="tc-name">'+c.n+'</div><div class="tc-off">'+(c.o==='—'?'No roll discount yet':c.o+(c.o.indexOf('$')>-1?' off every roll':''))+'</div></div>'+
      (n?'<div class="tc-nx"><div class="tc-nxh"><span><b>'+tmore()+'</b> boxes to <b>'+n.n+'</b></span><span>'+D.boxes+' / '+D.nextAt+'</span></div><div class="tc-bar" role="progressbar" aria-valuemin="0" aria-valuemax="'+D.nextAt+'" aria-valuenow="'+D.boxes+'" aria-label="Progress to '+n.n+'"><i style="width:'+pct.toFixed(1)+'%"></i></div><div class="tc-nxs">Next tier · '+n.o+(n.o.indexOf('$')>-1?' off every roll':'')+'</div></div>':'<div class="tc-nx"><div class="tc-nxs">You are on the top tier.</div></div>')+
      '<a class="tc-link" href="'+PAGES.account+'#tiers">Compare all tiers <span aria-hidden="true">→</span></a></aside>'; }
  function tladder(){ var t=D.tiers;
    return '<details class="tdet" id="tiers"><summary>Tier details <span class="tdemo">Demo data</span></summary><div class="tl" role="list">'+t.map(function(x,i){ var cur=i===tcurI(), nx=i===tcurI()+1; return '<div role="listitem" class="tl-i '+tcls(x.n)+(cur?' me':'')+(nx?' nx':'')+(i<tcurI()?' past':'')+'">'+tmark(x.n)+'<div class="tl-n">'+x.n+'</div><dl><dt>Requirement</dt><dd>'+x.d+'</dd><dt>Roll discount</dt><dd>'+x.o+'</dd></dl>'+(cur?'<span class="tl-b">YOUR TIER</span>':nx?'<span class="tl-b nx">NEXT</span>':'')+'</div>'; }).join('')+'</div>'+
      '<p class="tl-note">The current data defines only the roll discount for each tier. Other benefits are not shown until they are confirmed.</p></details>'; }
  function empty(t,p,href,cta){ return '<div class="es"><b>'+t+'</b><p>'+p+'</p>'+(href?'<a class="dbtn sm" href="'+href+'">'+cta+'</a>':'')+'</div>'; }
  var SIDE=[['home','Dashboard',PAGES.home],['shop','Shop',PAGES.shop],['cart','Cart',PAGES.cart],['orders','Orders',PAGES.orders],['warranty','Warranty',PAGES.warranty],['claims','Claims',PAGES.claims],['account','Account',PAGES.account]];
  var SIDE2=[['marketing','Marketing materials',PAGES.marketing]];
  var SACT={home:'home',shop:'shop',product:'shop','product-info':'shop',cart:'cart',checkout:'cart',orders:'orders',warranty:'warranty',register:'warranty',claims:'claims',account:'account',marketing:'marketing'}[page];
  var SICON={home:'home',shop:'shop',cart:'cart',orders:'orders',warranty:'warranty',claims:'claims',account:'account',marketing:'mkt'};
  function sideHTML(){ var it=function(m){ return '<li><a class="ds-i" title="'+m[1]+'" href="'+m[2]+'"'+(SACT===m[0]?' aria-current="page"':'')+'>'+ic(SICON[m[0]])+'<span>'+m[1]+'</span>'+(m[0]==='cart'?'<b class="ds-n" id="sideCartN">'+cartGet().length+'</b>':'')+'</a></li>'; };
    return '<aside class="dside" id="dside"><nav aria-label="Dealer navigation"><a class="ds-pub" href="'+G.publicHome+'" title="Home">'+ICON.home+'<span>Home</span></a><ul class="ds-l">'+SIDE.map(it).join('')+'</ul><div class="ds-h">Resources</div><ul class="ds-l">'+SIDE2.map(it).join('')+'</ul></nav>'+
      '<div class="ds-f"><span>'+esc(D.user.shop)+'</span><button type="button" id="sideOut">Log out</button></div></aside>'; }
  function shell(){
    var admin = page==='admin', act = ACTIVE[page], idx = searchIndex();
    var links, mega='', mob='';
    if(admin){
      links='<li><a href="'+PAGES.admin+'" aria-current="page">Claims review</a></li>';
    } else {
      links = MENU.map(function(m){ var cur = act===m[0]; return '<li class="pn-it'+(m[3].length?' has':'')+'" data-m="'+m[0]+'"><a href="'+m[2]+'"'+(cur?' aria-current="page"':'')+(m[3].length?' aria-haspopup="true" aria-expanded="false"':'')+'>'+m[1]+'</a></li>'; }).join('');
      mega = MENU.filter(function(m){return m[3].length;}).map(function(m){ return '<div class="pn-mega" id="mega-'+m[0]+'" data-m="'+m[0]+'" role="region" aria-label="'+m[1]+' menu"><div class="pn-mega-in">'+m[3].map(function(s){ return '<a href="'+s[1]+'">'+s[0]+'</a>'; }).join('')+'</div></div>'; }).join('');
      mob = '<nav class="pn-mob" id="pnMob" aria-label="Mobile navigation"><a class="pn-mpub" href="'+G.publicHome+'">'+ICON.home+'<span>Home</span></a><form class="pn-mob-s" role="search"><input type="search" id="mobQ" placeholder="Search films, orders, registrations" aria-label="Search"></form><ul>'+SIDE.concat(SIDE2).map(function(m){ return '<li><div class="pn-mrow"><a href="'+m[2]+'"'+(SACT===m[0]?' aria-current="page"':'')+'>'+m[1]+'</a></div></li>'; }).join('')+'</ul>'+
        '<div class="pn-mfoot"><a href="'+G.publicHome+'">Home</a><button type="button" id="mobOut">Log out</button></div></nav>';
    }
    if(!admin){ mega=''; }
    var nav = '<a class="skip" href="#app">Skip to content</a>'+
      '<div class="dstrip">'+(G.test?'Test account · '+esc(D.accountLabel)+' · ':'')+'Design mockup · demo session — no real account, server or data is connected. <button type="button" id="stripOut">Log out</button> <button type="button" id="stripNotes" aria-pressed="false">Show review notes</button></div>'+
      '<header class="pn'+(admin?' admin':'')+'" id="pnHdr"><div class="pn-in">'+
      '<a class="pn-logo" href="'+(admin?PAGES.admin:PAGES.home)+'" aria-label="MiracleCoat dealer home"><img src="'+LOGO+'" alt="MiracleCoat"><span class="pn-tag">'+(admin?'Admin':'Dealer')+'</span></a>'+
      (admin?'<nav class="pn-menu" aria-label="Dealer navigation"><ul id="pnList">'+links+'</ul></nav>':'')+
      '<div class="pn-ico"><a class="pn-pub" href="'+G.publicHome+'" title="Home">'+ICON.home+'<span>Home</span></a>'+(admin?'':'<span class="pn-dlr"><b>'+esc(D.user.shop)+'</b><small>'+esc(D.user.name)+'</small></span>'+tchip()+'<button type="button" class="pn-i" id="pnSearchBtn" aria-label="Search" aria-expanded="false">'+ICON.search+'</button><a class="pn-i pn-cart" href="'+PAGES.cart+'" aria-label="Cart">'+ICON.bag+'<b id="cartN">'+cartGet().length+'</b></a>')+
      '<div class="pn-acc"><button type="button" class="pn-i" id="usrBtn" aria-haspopup="true" aria-expanded="false" aria-label="Account">'+ICON.user+'</button>'+
      '<div class="pn-accm" id="usrMenu" role="menu"><div class="pn-accm-h"><b>'+esc(admin?'Admin':D.user.shop)+'</b><span>'+(admin?'ADMIN':D.user.tier+' TIER'+(D.user.member?' · '+D.user.member:' · NEW ACCOUNT'))+'</span></div>'+(admin?'':'<a role="menuitem" href="'+PAGES.account+'">My account</a><a role="menuitem" href="'+PAGES.account+'#map">Installer map listing</a>')+
      '<a role="menuitem" href="'+G.publicHome+'">Home</a><button type="button" role="menuitem" id="logoutBtn">Log out</button></div></div>'+
      '<button type="button" class="pn-i pn-burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="pnMob"><i></i><i></i></button></div></div>'+'<div class="pn-back"><a class="pn-backb" href="'+G.publicHome+'" data-public-main>'+ICON.home+'<span>Home</span></a></div>'+(admin?'':'<nav class="mtabs" id="mTabs" aria-label="Sections">'+NAV.map(function(n){ return '<a href="'+PAGES[n[0]]+'"'+(act===n[0]?' aria-current="page"':'')+'>'+n[1]+'</a>'; }).join('')+'</nav>')+(admin?'':tbar())+mega+
      '<div class="pn-search" id="pnSearch" role="search" hidden><div class="pn-search-in"><div class="pn-sf"><span aria-hidden="true">'+ICON.search+'</span><input id="sq" type="search" autocomplete="off" placeholder="Search films, orders, registrations, claims" aria-label="Search the dealer area"><button type="button" class="pn-i" id="sqx" aria-label="Close search">'+ICON.close+'</button></div><div class="pn-sr" id="sr" aria-live="polite"></div></div></div>'+mob+'</header><div class="pn-scrim" id="pnScrim" hidden></div>'+(admin?'':'<div class="pn-tier-m">'+tbar()+'</div>');
    var f = function(t,list){ return '<div><h2>'+t+'</h2><ul>'+list.map(function(x){ return '<li><a href="'+x[1]+'">'+x[0]+'</a></li>'; }).join('')+'</ul></div>'; };
    var foot = '<footer class="pf"><div class="pf-in"><div class="pf-cols">'+
      f('Shop',[['All Products',PAGES.shop],['Your cart',PAGES.cart]])+
      f('Orders &amp; warranty',[['My orders',PAGES.orders],['My registrations',PAGES.warranty],['Register a warranty',PAGES.register],['My claims',PAGES.claims+'#mine'],['Report a film defect',PAGES.claims+'#defect']])+
      f('Resources',[['Marketing materials',PAGES.marketing],['My account',PAGES.account],['Installer map listing',PAGES.account+'#map']])+
      f('MiracleCoat',[['Home',G.publicHome],['About Us','V322about-us.html'],['Technology','V322technology.html'],['Support','V322support.html'],['Warranty information','V322warranty.html'],['Privacy','V322privacy-policy.html']])+
      '</div><div class="pf-bot"><span>© 2026 MiracleCoat Inc.</span><span>Dealer support: '+D.support.phone+' · <a href="mailto:'+D.support.email+'">'+D.support.email+'</a> · '+D.support.hours+'</span><a href="V322terms.html" target="_blank" rel="noopener">Terms</a></div></div></footer><div class="dtoast" id="dtoast" role="status" aria-live="polite"></div>';
    W.body.insertAdjacentHTML('afterbegin', nav);
    if(!admin){ var app0=$('#app'), lay=W.createElement('div'); lay.className='dlay'; app0.parentNode.insertBefore(lay,app0); lay.insertAdjacentHTML('beforeend',sideHTML()); lay.appendChild(app0); $('#sideOut').addEventListener('click',G.logout); }
    W.body.insertAdjacentHTML('beforeend', foot);
    var pn=$("#pnHdr"), scrim=$('#pnScrim'), openMega=null, hideT;
    function closeAll(){ setMega(null); closeSearch(); closeAcc(); closeMob(); }
    function setMega(k){
      clearTimeout(hideT);
      $$('.pn-mega',pn).forEach(function(m){ m.classList.toggle('on',m.getAttribute('data-m')===k); });
      $$('.pn-it > a',pn).forEach(function(a){ a.setAttribute('aria-expanded', a.parentNode.getAttribute('data-m')===k?'true':'false'); });
      openMega=k; scrim.hidden=!(k||$('#pnSearch').hidden===false); if(k){ closeSearch(true); closeAcc(); }
    }
    $$('.pn-it.has',pn).forEach(function(li){
      var k=li.getAttribute('data-m');
      li.addEventListener('mouseenter',function(){ if(W.documentElement.clientWidth>960) setMega(k); });
      li.addEventListener('focusin',function(){ if(W.documentElement.clientWidth>960) setMega(k); });
      li.addEventListener('mouseleave',function(){ hideT=setTimeout(function(){ if(openMega===k) setMega(null); },160); });
    });
    $$('.pn-mega',pn).forEach(function(m){ m.addEventListener('mouseenter',function(){ clearTimeout(hideT); }); m.addEventListener('mouseleave',function(){ hideT=setTimeout(function(){ setMega(null); },160); }); });
    pn.addEventListener('focusout',function(e){ if(!pn.contains(e.relatedTarget)) setMega(null); });
    /* search */
    var sb=$('#pnSearchBtn'), sp=$('#pnSearch'), sq=$('#sq');
    function closeSearch(keepScrim){ if(sp.hidden) return; sp.hidden=true; if(sb) sb.setAttribute('aria-expanded','false'); if(!keepScrim) scrim.hidden=true; }
    function openSearch(){ setMega(null); closeAcc(); sp.hidden=false; scrim.hidden=false; if(sb) sb.setAttribute('aria-expanded','true'); sq.focus(); renderSearch(''); }
    function renderSearch(q){
      q=q.trim().toLowerCase(); var out=$('#sr');
      if(!q){ out.innerHTML='<div class="pn-sh">Quick links</div><ul>'+[['Shop films',PAGES.shop],['Your cart',PAGES.cart],['Register a warranty',PAGES.register],['Report a film defect',PAGES.claims+'#defect'],['Marketing materials',PAGES.marketing]].map(function(x){ return '<li><a href="'+x[1]+'"><b>'+x[0]+'</b></a></li>'; }).join('')+'</ul>'; return; }
      var R=idx.filter(function(x){ return (x.t+' '+(x.kw||'')+' '+x.k).toLowerCase().indexOf(q)>-1; }).slice(0,8);
      out.innerHTML=R.length?'<ul>'+R.map(function(x){ return '<li><a href="'+x.h+'"><b>'+esc(x.t)+'</b><span>'+esc(x.k)+'</span></a></li>'; }).join('')+'</ul>':'<div class="pn-sh">No results for “'+esc(q)+'”.</div>';
    }
    if(sb){ sb.addEventListener('click',function(e){ e.stopPropagation(); sp.hidden?openSearch():closeSearch(); });
      sq.addEventListener('input',function(){ renderSearch(sq.value); });
      sq.addEventListener('keydown',function(e){ if(e.key==='Enter'){ var a=$('#sr a'); if(a) location.href=a.getAttribute('href'); } });
      $('#sqx').addEventListener('click',function(){ closeSearch(); sb.focus(); }); }
    /* account */
    var btn=$('#usrBtn'), menu=$('#usrMenu');
    function closeAcc(){ menu.classList.remove('on'); btn.setAttribute('aria-expanded','false'); }
    btn.addEventListener('click',function(e){ e.stopPropagation(); setMega(null); closeSearch(); var o=menu.classList.toggle('on'); btn.setAttribute('aria-expanded',o); });
    menu.addEventListener('click',function(e){ e.stopPropagation(); });
    /* mobile */
    (function(){ var h=$('#pnHdr'), ly=window.scrollY, tk=false, tb=$('#mTabs a[aria-current]'); if(tb&&tb.parentNode) tb.parentNode.scrollLeft=Math.max(0,tb.offsetLeft-24);
      window.addEventListener('scroll',function(){ if(tk) return; tk=true; requestAnimationFrame(function(){ var y=window.scrollY, open=($('#pnMob')&&$('#pnMob').classList.contains('on'))||($('#pnSearch')&&!$('#pnSearch').hidden)||document.body.classList.contains('md-open');
        if(!small()||open||y<80) h.classList.remove('pn--up'); else if(y>ly+6) h.classList.add('pn--up'); else if(y<ly-6) h.classList.remove('pn--up'); ly=y; tk=false; }); },{passive:true}); })();
    var bg=$('#burger'), mo=$('#pnMob');
    function closeMob(){ if(!mo) return; mo.classList.remove('on'); bg.setAttribute('aria-expanded','false'); W.body.classList.remove('pn-lock'); }
    bg.addEventListener('click',function(){ if(!mo){ return; } setMega(null); closeSearch(); closeAcc(); var o=mo.classList.toggle('on'); bg.setAttribute('aria-expanded',o); W.body.classList.toggle('pn-lock',o); });
    if(mo){ $$('.pn-mexp',mo).forEach(function(b){ b.addEventListener('click',function(){ var s=b.parentNode.nextElementSibling, o=s.hidden; s.hidden=!o; b.setAttribute('aria-expanded',o); b.textContent=o?'−':'+'; }); });
      $('#mobOut').addEventListener('click',G.logout);
      $('#mobQ').addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); var q=this.value.trim().toLowerCase(); var r=idx.filter(function(x){ return (x.t+' '+(x.kw||'')).toLowerCase().indexOf(q)>-1; })[0]; if(r) location.href=r.h; else toast('No results for “'+this.value.trim()+'”.'); } }); }
    if(admin){ bg.hidden=true; }
    scrim.addEventListener('click',closeAll);
    W.addEventListener('click',closeAcc);
    W.addEventListener('keydown',function(e){ if(e.key==='Escape') closeAll(); });
    W.addEventListener('resize',function(){ if(W.documentElement.clientWidth>960) closeMob(); });
    $('#logoutBtn').addEventListener('click',G.logout); $('#stripOut').addEventListener('click',G.logout);
    $('#stripNotes').addEventListener('click',function(){ var o=W.body.classList.toggle('show-notes'); this.setAttribute('aria-pressed',o); this.textContent=o?'Hide review notes':'Show review notes'; });
    W.addEventListener('click',function(e){ var t=e.target.closest('[data-toast]'); if(t){ e.preventDefault(); toast(t.getAttribute('data-toast')); } });
  }

  /* ───── pieces ───── */
  function pic(g,cls){ return '<img class="'+(cls||'')+'" src="'+g.src+'" alt="'+esc(g.alt)+'" width="1024" height="1024" loading="lazy" decoding="async">'; }
  function ph(t,cls){ return '<div class="dph '+(cls||'')+'">'+esc(t)+'</div>'; }
  function tbc(t){ return '<div class="dtbc">'+t+'</div>'; }
  /* V322: Orders / Warranty / Claims 공통 — 요약 줄, 결제 배지, 모바일 '목록으로' 링크 */
  function sumH(a){ return a.map(function(x){ return '<div'+(x[3]?' class="'+x[3]+'"':'')+'><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</div>'; }).join(''); }
  function payH(s){ return s?'<span class="dbadge pay '+statusCls(s)+'">'+esc(s)+'</span>':'<span class="dnil" title="Payment status is not part of the sample data">—</span>'; }
  function small(){ return window.matchMedia && matchMedia('(max-width:960px)').matches; }
  function mdClose(){ document.body.classList.remove('md-open'); $$('.md-path,.md-target').forEach(function(x){ x.classList.remove('md-path','md-target'); }); }
  function jumpTo(sel){ var e=$(sel); if(!e||!small()) return; mdClose(); var a=e.parentNode, app=$('#app'); e.classList.add('md-target'); while(a&&a!==app&&a!==document.body){ a.classList.add('md-path'); a=a.parentNode; } if(app) app.classList.add('md-path'); document.body.classList.add('md-open'); try{ history.pushState({md:1},''); }catch(x){} window.scrollTo(0,0); }
  document.addEventListener('click',function(ev){ var b=ev.target.closest&&ev.target.closest('.oback'); if(b&&document.body.classList.contains('md-open')){ ev.preventDefault(); ev.stopImmediatePropagation(); mdClose(); try{ history.back(); }catch(x){} window.scrollTo(0,0); } },true);
  window.addEventListener('popstate',function(){ if(document.body.classList.contains('md-open')) mdClose(); });
  window.addEventListener('resize',function(){ if(!small()) mdClose(); });
  function steps(labels,cur,dates){ return '<div class="steps" role="list">'+labels.map(function(l,i){ return '<div role="listitem" class="'+(i<=cur?'on':'')+(i===cur?' cur':'')+'">'+l+(dates&&dates[i]?'<small>'+dates[i]+'</small>':'')+'</div>'; }).join('')+'</div>'; }
  function statusCls(s){ return {'Delivered':'green','Shipped':'blue','Processing':'amber','Active':'green','Claim open':'amber','Info needed':'pink','In review':'amber','Return label sent':'blue','Approved':'green','Declined':'gray','Pending':'amber','Cancelled':'gray','Refunded':'blue','Paid (test)':'green','Awaiting payment':'amber','Failed':'pink','Unpaid':'gray','Refund pending (test)':'amber','Refunded (test)':'blue'}[s]||'gray'; }
  function badgeH(s){ return '<span class="dbadge '+statusCls(s)+'">'+esc(s)+'</span>'; }

  /* ───── HOME (V322 bento: 레이아웃=참고 이미지1(비대칭 타일 그리드), 콘텐츠=참고 이미지2. 실제 데이터(D)만 사용, 값이 없으면 비워 둠) ───── */
  var IC={
    shop:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    orders:'<path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z"/><path d="M4 7l8 4 8-4M12 11v10"/>',
    warranty:'<path d="M12 3 5 6v5.5c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    account:'<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c.8-3.6 3.6-5.5 7-5.5s6.2 1.9 7 5.5"/>',
    arrow:'<path d="M7 17 17 7M9 7h8v8"/>',
    home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4v-9Z"/>',
    cart:'<path d="M3 4h2.5l2 11h10l2-8H7"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="16.5" cy="19" r="1.4"/>',
    claims:'<path d="M5 4h10l4 4v12H5V4Z"/><path d="M15 4v4h4M12 11.5v3.5M12 17.6v.1"/>',
    mkt:'<rect x="4" y="5" width="16" height="14" rx="1.5"/><path d="m4 15 4-4 4 4 3-3 5 5"/><circle cx="9" cy="9.5" r="1.2"/>'
  };
  function ic(n){ return '<svg class="bt-ic" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+IC[n]+'</svg>'; }
  /* V322: 대시보드 프로모션 슬롯 — 관리자 Promo banner 페이지에서 저장한 값(assets/promo-banner.js)을 그대로 표시. 꺼짐/기간 종료/예정이면 슬롯을 그리지 않음 */
  function promoTile(){
    var P=window.MCPromo, b=P&&P.live(); if(!b) return '';
    var href=b.link==='warranty'?PAGES.warranty:b.link==='marketing'?PAGES.marketing:b.link==='custom'&&/^https:\/\//i.test(b.url||'')?b.url:PAGES.shop;
    var ext=b.link==='custom'&&href===b.url;
    return '<a class="bt-t bt-d bt-promo" href="'+esc(href)+'"'+(ext?' target="_blank" rel="noopener"':'')+' aria-label="Promotion: '+esc(b.title)+'"><span class="bt-pimg"><img src="'+esc(b.image)+'" alt="'+esc(b.alt)+'"></span><span class="bt-ptx"><b>'+esc(b.title)+'</b>'+(b.detail?'<span>'+esc(b.detail)+'</span>':'')+'</span><span class="bt-go" aria-hidden="true">'+ic('arrow')+'</span></a>';
  }
  function home(){
    var u=D.user, O=D.orders, R=D.regs;
    var ci=tcurI(), cur=D.tiers[ci], nx=tnext(), hasOff=(cur.off||0)>0;
    var aw=0; O.forEach(function(o){ if(o.status==='Processing') (o.lines||[]).forEach(function(l){ aw+=l.q||0; }); });
    var pct=nx?Math.min(1,D.boxes/D.nextAt):1, CIR=2*Math.PI*66;
    var noY=function(d){ return esc(String(d).replace(/,\s*\d{4}$/,'')); };
    function th(id,t,link,lh){ return '<div class="bt-h"><h2 id="'+id+'">'+t+'</h2>'+(link?'<a class="bt-lk" href="'+lh+'">'+link+' →</a>':'')+'</div>'; }
    function shipCell(o){ if(o.tracking) return '<b class="bt-trk">'+esc(o.tracking)+'</b>'; if(o.status==='Processing') return 'Not shipped yet'; if(o.status==='Shipped'&&o.arrives) return 'Arrives '+esc(o.arrives); return '<span class="bt-no">—</span>'; }
    var tierLines=[];
    tierLines.push('<div class="bt-big">'+(nx?tmore()+' boxes to '+tcap(nx.n):'Top tier reached')+'</div>');
    tierLines.push('<div class="bt-sm">'+(hasOff?esc(cur.o)+' per roll':'Standard list pricing')+(aw?' · '+aw+' box'+(aw>1?'es':'')+' awaiting shipment':'')+'</div>');
    var tools=[['shop','Shop','Order film at your '+tcap(cur.n)+' price',PAGES.shop],['orders','Orders','Status and UPS tracking',PAGES.orders],['warranty','Warranty','Register installs and look up warranties',PAGES.warranty],['account','Account','Shop profile, listing, and password',PAGES.account]];
    var res=[['Installer guide (PDF)','↓',PAGES.marketing+'#documents'],['Logos & brand kit','→',PAGES.marketing+'#logos'],['Flyers & product videos','→',PAGES.marketing+'#print'],['Customer aftercare (copy & paste)','→',PAGES.marketing+'#all'],['Order ColorShield swatch book','→',PAGES.product]];
    var html='<div class="bt'+(promoTile()?'':' bt--nopromo')+'">'+
      '<section class="bt-t bt-dark bt-a" aria-label="Welcome"><div class="bt-eb">Dealer Portal</div><h1>'+(O.length?'Welcome back, ':'Welcome, ')+esc(u.name)+'</h1><p>'+esc(u.shop)+' · <span class="bt-chip"><i></i>'+esc(cur.n)+'</span>'+(u.member?' · '+esc(u.member):'')+'</p></section>'+
      promoTile()+
      '<section class="bt-t bt-dark bt-b" aria-labelledby="btTier"><div class="bt-row"><h2 class="bt-eb" id="btTier">Your tier</h2><span class="bt-chip"><i></i>'+esc(cur.n)+'</span></div>'+
        '<div class="bt-tier"><div class="bt-ring"><svg viewBox="0 0 160 160" aria-hidden="true"><circle cx="80" cy="80" r="66" fill="none" stroke="#2b2b2a" stroke-width="9"/><circle cx="80" cy="80" r="66" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+(CIR*pct).toFixed(1)+' '+CIR.toFixed(1)+'" transform="rotate(-90 80 80)"/></svg><div><b>'+D.boxes+'</b><span>boxes purchased</span></div></div>'+
        '<div class="bt-tt">'+tierLines.join('')+'<a class="bt-lk" href="'+PAGES.account+'#tiers">See all tier levels →</a></div></div></section>'+
      '<nav class="bt-t bt-dark bt-c" aria-label="Main sections"><ul>'+tools.map(function(x){ return '<li><a href="'+x[3]+'" title="'+esc(x[2])+'"><span class="bt-sq">'+ic(x[0])+'</span><b>'+x[1]+'</b></a></li>'; }).join('')+'</ul></nav>'+
      '<section class="bt-t bt-light bt-e" aria-labelledby="btRo">'+th('btRo','Recent orders','View all',PAGES.orders)+
        (O.length?'<table class="bt-tb"><thead><tr><th>Date</th><th>Items</th><th>Status</th></tr></thead><tbody>'+O.slice(0,3).map(function(o){ return '<tr data-href="'+PAGES.orders+'#'+o.id+'" tabindex="0"><td class="bt-dt">'+noY(o.date)+'</td><td class="bt-it">'+esc(o.items.replace(/ ×(\d+)/g,' × $1'))+'</td><td class="bt-stt">'+badgeH(o.status)+'</td></tr>'; }).join('')+'</tbody></table><p class="bt-fn">Tracking numbers are on the Orders page. Status updates automatically from Shopify.</p>'
          :'<p class="bt-empty">No orders yet. <a class="bt-lk" href="'+PAGES.shop+'">Shop films →</a></p>')+'</section>'+
      '<section class="bt-t bt-dark bt-f" aria-labelledby="btRs"><h2 class="bt-h2" id="btRs">Dealer resources</h2><ul>'+res.map(function(x){ return '<li><a href="'+x[2]+'"><span>'+x[0]+'</span><i aria-hidden="true">'+x[1]+'</i></a></li>'; }).join('')+'</ul></section>'+
      '<section class="bt-t bt-light bt-g" aria-labelledby="btWh">'+th('btWh','Warranty history',R.length?'View all':'',PAGES.warranty)+
        (R.length?'<table class="bt-tb"><thead><tr><th>Card code</th><th>Customer</th><th>Film</th><th>Installed</th></tr></thead><tbody>'+R.slice(0,5).map(function(r){ return '<tr data-href="'+PAGES.warranty+'#'+r.vin+'" tabindex="0"><td class="bt-cd"><b>'+esc(r.card||r.vin)+'</b></td><td>'+esc(r.cust)+'</td><td>'+esc(r.film.replace(' · MC1020',''))+'</td><td class="bt-dt">'+esc(r.inst)+'</td></tr>'; }).join('')+'</tbody></table>'
          :'<p class="bt-empty">No warranties registered yet. <a class="bt-lk" href="'+PAGES.register+'">Register a warranty →</a></p>')+'</section>'+
      '<section class="bt-t bt-dark bt-r" aria-labelledby="btRp"><h2 class="bt-eb" id="btRp">Your sales &amp; distribution rep</h2><p>Text or call (626) 366-7000<br><a href="mailto:sales@miraclecoatusa.com">sales@miraclecoatusa.com</a><br>Defect claims within 60 days of delivery</p><div class="bt-btns"><a class="bt-btn line" href="'+PAGES.claims+'#defect">Report a defect</a><a class="bt-btn" href="sms:+16263667000">Text your rep</a></div></section>'+
    '</div>';
    $('#app').innerHTML=html;
    $$('.bt-tb tr[data-href]').forEach(function(r){ r.addEventListener('click',function(e){ if(e.target.closest('a')) return; location.href=r.getAttribute('data-href'); }); r.addEventListener('keydown',function(e){ if(e.key==='Enter') location.href=r.getAttribute('data-href'); }); });
  }

  /* ───── SHOP (V223: Polestar Extras 구조 — 큰 제목, 밑줄 탭, 좌측 목록, 회색 타일 그리드) ───── */
  function shop(){
    /* V223: 상단 카테고리 탭·좌측 Search/Type/Sort·Tier 영역·베스트 배지·Accessories 제거. 제품 목록만 전체 폭으로 표시. */
    $('#app').innerHTML='<div class="pg-h"><div class="deyebrow">SHOP</div><h1 class="dh1">Order film</h1></div>'+
      '<div class="shop"><div><div class="pcount" id="pcount" aria-live="polite"></div><div class="pgrid" id="pgrid"></div></div></div>'+
      tbc('V223: 요청에 따라 Shop 의 Tier 표시, 베스트 배지, 상단 카테고리 탭, 좌측 Search/Type/Sort 와 Accessories(샘플 제품 포함)를 제거했습니다. 제품명·카테고리·두께는 공개 웹사이트 데이터를 그대로 사용하고, 롤 폭·길이·가격은 기존 숍 데이터입니다.');
    var L=D.products;
    $('#pcount').textContent=L.length+' products';
    $('#pgrid').innerHTML=L.map(function(p){
      var href=pdetail(p);
      var img='<div class="pimg">'+(p.img?pic(p.img):ph(p.ph))+'</div>';
      return '<article class="pcard" data-id="'+p.id+'"><a class="pl" href="'+href+'">'+img+'</a><div class="pcat">'+p.line+'</div><div class="pname"><a href="'+href+'">'+p.name+'</a></div><div class="pspec">'+p.spec+'</div>'+
        (priced(p)?'<div class="pprice"><b>'+money(p.price)+'</b>'+(p.list?'<s>'+money(p.list)+'</s><em>Save '+money(p.list-p.price)+' per roll</em>':'')+'</div>':'<div class="pprice"><b style="font-size:.62em;font-weight:400;letter-spacing:.02em">Price to be confirmed</b></div>')+
        (!priced(p)?'<a class="dbtn line sm" href="'+href+'">View details →</a>':p.detail?'<a class="dbtn line sm" href="'+p.detail+'">Choose color →</a>':'<button class="dbtn line sm" type="button" data-add="'+p.id+'">Add to cart</button>')+'</article>'; }).join('');
    $('#pgrid').addEventListener('click',function(e){ var b=e.target.closest('[data-add]'); if(!b) return; cartAdd(b.getAttribute('data-add'),1,null); toast(prod(b.getAttribute('data-add')).name+' added to cart.'); });
  }

  /* ───── 제품 상세 공통 조각 (V223): 공개 웹사이트 데이터에서 읽은 스펙·특징 ───── */
  function specNote(n){ if(!n) return ''; var t=/\[TBC\]/.test(n); n=n.replace(/\s*\[TBC\]/,'').trim(); return (n?'<small>'+esc(n)+'</small>':'')+(t?'<small class="tcf">Marked “to be confirmed” on the public website</small>':''); }
  function specRows(p){
    var pb=p.pub, rows=[];
    if(pb){
      if(p.variant){ rows.push('<div><dt>Thickness</dt><dd>'+esc(p.thick||'—')+specNote('Thicker option of Miracle Clear 8mil')+'</dd></div>'); }
      else {
        (pb.specs||[]).concat(pb.specsMore||[]).forEach(function(x){
          var v=x.pair? x.pair.map(function(q){ return esc(q.name)+' '+esc(q.v); }).join(' · ') : esc(x.v);
          rows.push('<div><dt>'+esc(x.l)+'</dt><dd>'+v+specNote(x.n)+'</dd></div>'); });
        if((pb.finishes||[]).length && !(pb.specs||[]).some(function(x){ return x.l==='Finish'; })) rows.push('<div><dt>Finishes</dt><dd>'+pb.finishes.map(esc).join(' · ')+'</dd></div>');
      }
    }
    return rows;
  }
  function specsHtml(p,extra){
    var rows=specRows(p);
    if(p.size) rows.push('<div><dt>Roll size</dt><dd>'+esc(p.size)+'<small class="tcf">Dealer shop data · not listed on the public website</small></dd></div>');
    else if(p.pub) rows.push('<div><dt>Roll size</dt><dd>To be confirmed<small class="tcf">Not listed on the public website</small></dd></div>');
    (extra||[]).forEach(function(x){ rows.push('<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+(x[2]?'<small class="tcf">'+esc(x[2])+'</small>':'')+'</dd></div>'); });
    if(!rows.length) return '<div class="specs"><h3>Specs</h3><p class="dhelp">No specs are listed for this item yet (not on the public website).</p></div>';
    return '<div class="specs"><h3>Specs</h3><dl>'+rows.join('')+'</dl></div>';
  }
  function featHtml(p){
    var pb=p.pub; if(!pb||p.variant||!(pb.whys||[]).length) return '';
    var L=pb.whys.filter(function(w){ return w.d; });
    return '<section class="feat-l"><h2>Key features</h2><ul>'+L.map(function(w){ return '<li><b>'+esc(w.t)+'</b><span>'+esc(w.d)+'</span></li>'; }).join('')+'</ul></section>';
  }
  function pubLink(p){ return p.link? '<a class="dlink" href="'+p.link+'">View on the public product page →</a>' : ''; }

  /* ───── PRODUCT (ColorShield) ───── */
  function product(){
    var p=prod('cs'), st={c:null,q:1};
    $('#app').innerHTML='<div class="crumb"><a href="'+PAGES.shop+'">Shop</a> / '+esc(p.name)+'</div><div class="pdp"><div><div class="pdp-main has-img" id="pMain">'+(p.img?pic(p.img):'<div class="dph">[Roll photo]</div>')+'<span class="cap" id="pCap"></span></div>'+
      '<div class="pdp-th"><div class="th-on">'+(p.img?pic(p.img):'<div class="dph">[Roll]</div>')+'</div><div class="dph">[Box]</div><div class="dph">[On car]</div><div class="dph">[Swatch]</div></div></div>'+
      '<div><div class="pdp-eb">'+esc(p.line)+' · Wet install only</div><h1>'+esc(p.name)+'</h1>'+(p.pub&&p.pub.sub?'<div class="pdp-sub">'+esc(p.pub.sub)+'</div>':'')+'<div class="pdp-meta"><span class="stock">In stock</span><span>'+esc(p.spec)+' roll</span></div>'+(p.pub&&p.pub.lede?'<p class="pdp-lede">'+esc(p.pub.lede)+'</p>':'')+
      '<div class="pdp-price"><b>'+money(p.price)+'</b>'+(p.list&&p.list>p.price?'<s>'+money(p.list)+'</s>':'')+'<span class="t">'+tmark(D.user.tier)+D.user.tier+' PRICE</span></div>'+
      '<div class="pdp-ch"><span><b>Color</b></span></div>'+
      '<div class="cfields"><label class="cf"><span>Color Name</span><input class="dinp" id="cName" type="text" autocomplete="off" autocapitalize="words" spellcheck="false" maxlength="60" placeholder="e.g. Miracle Blue" aria-label="Color Name"></label>'+
      '<label class="cf"><span>Color Code</span><input class="dinp" id="cCode" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="32" placeholder="e.g. MC1051" aria-label="Color Code"></label></div>'+
      '<div class="dhelp" id="swNote" hidden></div><div class="dhelp" id="swEcho" aria-live="polite">Enter a Color Code or Color Name to order.</div>'+
      '<div class="buyrow"><div class="qty"><button type="button" id="qm" aria-label="Decrease quantity">−</button><output id="qv" aria-live="polite">1</output><button type="button" id="qp" aria-label="Increase quantity">+</button></div><button class="dbtn" id="addBtn" type="button"></button></div>'+
      '<div class="assure"><div><b>Free delivery</b>Order by 7 PM CDT, arrives in 2–4 business days.</div><div><b>10-year warranty</b>Register each install in the portal. <a class="dlink" href="V322warranty.html">Details</a></div></div>'+
      specsHtml(p,[['Base material','TPU','Dealer shop data'],['Install','Wet install only · slip 5 ml/gal','Dealer shop data']])+'<div class="speclinks"><a class="dlink" href="#" data-toast="Install guide is not linked in this mockup (TBC).">Install guide</a>'+pubLink(p)+'</div></div></div>'+featHtml(p).replace('<section','<section style="grid-column:1/-1"')+'</div>'+
      '<section class="often"><h2>Often ordered with</h2>'+tbc('확인 필요: “Often ordered with” 섹션의 상품 구성이 영상 하단에 잘려 보이지 않아 제목만 구현했습니다.')+'</section>'+
      tbc('V322: 색상은 등록 여부와 무관하게 딜러가 Color Name / Color Code 를 직접 입력해 주문합니다(목록·검색 결과·선택 기능 없음). 입력값은 장바구니와 주문 정보에 그대로 저장됩니다.');
    /* V322: 색상 목록·자동완성·선택 기능 없음. 딜러가 입력한 Color Name / Color Code 를 그대로 주문 정보에 담습니다(등록 여부와 무관). */
    var OKTXT=/^[A-Za-z0-9\u00C0-\u024F][A-Za-z0-9\u00C0-\u024F ._\/#&'()+-]{0,59}$/;
    function clean(v){ return String(v||'').replace(/\s+/g,' ').trim(); }
    function read(){ var code=clean($('#cCode').value).toUpperCase(), name=clean($('#cName').value), err='';
      if(code && !OKTXT.test(code)) err='Color Code can use letters, numbers, spaces and . _ / # - (up to 32 characters).';
      else if(name && !OKTXT.test(name)) err='Color Name can use letters, numbers, spaces and . _ / # & \' ( ) + - (up to 60 characters).';
      if(code.length>32) err='Color Code can be up to 32 characters.';
      return {code:code,name:name,err:err,ok:!err&&!!(code||name)}; }
    function label(c){ return [c.code,c.name].filter(Boolean).join(' · '); }
    function paint(){
      var c=read(); st.c=c;
      $('#swNote').hidden=!c.err; $('#swNote').textContent=c.err;
      $('#swEcho').textContent=c.ok?'Color on this order: '+label(c):(c.err?'':'Enter a Color Code or Color Name to order.');
      $('#qv').textContent=st.q; $('#addBtn').textContent='Add to cart · '+money(p.price*st.q); $('#addBtn').disabled=!c.ok; $('#addBtn').setAttribute('aria-disabled',String(!c.ok));
    }
    paint();
    $('#cCode').addEventListener('input',paint); $('#cName').addEventListener('input',paint);
    $('#qm').addEventListener('click',function(){ st.q=Math.max(1,st.q-1); paint(); }); $('#qp').addEventListener('click',function(){ st.q=Math.min(99,st.q+1); paint(); });
    $('#addBtn').addEventListener('click',function(){ var c=read(); if(!c.ok) return paint(); cartAdd('cs',st.q,label(c),{code:c.code,name:c.name}); toast(p.name+' added to cart.'); });
  }

  /* ───── PRODUCT INFO (V223): ColorShield 외 제품 공통 상세 — 제품은 #id 로 지정(coat, plus, m, phantom, vision, swatch) ───── */
  function productInfo(){
    function draw(){
      var id=decodeURIComponent((location.hash||'').slice(1)), p=D.products.filter(function(x){ return x.id===id; })[0];
      if(!p){ $('#app').innerHTML='<div class="crumb"><a href="'+PAGES.shop+'">Shop</a></div><h1 class="dh1">Product not found</h1><p class="pg-sub">Choose a product from the shop.</p><p><a class="dbtn" href="'+PAGES.shop+'">Back to shop</a></p>'; return; }
      if(p.detail){ location.replace(p.detail); return; }
      document.title=p.name+' · MiracleCoat Dealer';
      var q=1, pb=p.pub;
      var lede=p.variant? 'The thicker option of Miracle Clear (8.8 MIL).' : (pb&&pb.lede)||'';
      var notes=[];
      if(p.variant) notes.push('Miracle Clear 9mil is shown on the public website as Miracle Coat Plus, inside the Miracle Clear page. Other specs for Plus are not listed there.');
      $('#app').innerHTML='<div class="crumb"><a href="'+PAGES.shop+'">Shop</a> / '+esc(p.name)+'</div><div class="pdp"><div><div class="pdp-main'+(p.img?' has-img':'')+'" id="pMain">'+(p.img?pic(p.img):'<div class="dph">'+esc(p.ph)+'</div>')+'</div>'+(p.gallery.length>1?'<div class="pdp-th g" id="pTh">'+p.gallery.map(function(g,i){ return '<button type="button" class="th'+(i?'':' on')+'" data-i="'+i+'" aria-label="'+esc(g.label||('Image '+(i+1)))+'" aria-pressed="'+(i===0)+'">'+pic(g)+'<span>'+esc(g.label||'')+'</span></button>'; }).join('')+'</div>':'')+'</div>'+
        '<div><div class="pdp-eb">'+esc(p.line)+'</div><h1>'+esc(p.name)+'</h1>'+(pb&&pb.sub&&!p.variant?'<div class="pdp-sub">'+esc(pb.sub)+'</div>':'')+
        '<div class="pdp-meta"><span class="stock">In stock</span><span>'+esc(p.spec)+(p.size?' roll':'')+'</span></div>'+(lede?'<p class="pdp-lede">'+esc(lede)+'</p>':'')+
        (priced(p)?'<div class="pdp-price"><b>'+money(p.price)+'</b>'+(p.list&&p.list>p.price?'<s>'+money(p.list)+'</s>':'')+'<span class="t">'+tmark(D.user.tier)+D.user.tier+' PRICE</span></div>'
          :'<div class="pdp-price"><b style="font-size:.6em;font-weight:400">Price to be confirmed</b></div>')+
        (priced(p)?'<div class="buyrow"><div class="qty"><button type="button" id="qm" aria-label="Decrease quantity">−</button><output id="qv" aria-live="polite">1</output><button type="button" id="qp" aria-label="Increase quantity">+</button></div><button class="dbtn" id="addBtn" type="button"></button></div>'
          :'<div class="buyrow"><button class="dbtn" id="addBtn" type="button" disabled aria-disabled="true" style="opacity:.45;cursor:not-allowed">Add to cart · available once pricing is confirmed</button></div>')+
        '<div class="assure"><div><b>Free delivery</b>Order by 7 PM CDT, arrives in 2–4 business days.</div><div><b>Warranty</b>Register each install in the portal. <a class="dlink" href="V322warranty.html">Details</a></div></div>'+
        specsHtml(p)+(notes.length?'<div class="dhelp pdp-note">'+notes.map(esc).join(' ')+'</div>':'')+'<div class="speclinks">'+pubLink(p)+(p.variant?' <a class="dlink" href="'+PAGES.pinfo+'#coat">See Miracle Clear 8mil →</a>':'')+'</div></div>'+featHtml(p).replace('<section','<section style="grid-column:1/-1"')+'</div>'+
        tbc('V223: 이 페이지의 제품명·카테고리·스펙·특징은 공개 웹사이트 데이터(products-data.js)를 그대로 읽습니다. 롤 규격과 가격은 기존 딜러 숍 데이터입니다. 공개 사이트에 없거나 [TBC]로 표시된 항목은 임의로 채우지 않았습니다.');
      $('#pMain').style.background='var(--d-tile)';
      var th=$('#pTh'); if(th) th.addEventListener('click',function(e){ var b=e.target.closest('[data-i]'); if(!b) return; var g=p.gallery[+b.getAttribute('data-i')], im=$('#pMain img'); im.src=g.src; im.alt=g.alt; $$('#pTh .th').forEach(function(x){ var on=x===b; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); }); });
      if(priced(p)){
        function paint(){ $('#qv').textContent=q; $('#addBtn').textContent='Add to cart · '+money(p.price*q); }
        paint();
        $('#qm').addEventListener('click',function(){ q=Math.max(1,q-1); paint(); }); $('#qp').addEventListener('click',function(){ q=Math.min(99,q+1); paint(); });
        $('#addBtn').addEventListener('click',function(){ cartAdd(p.id,q,null); toast(p.name+' added to cart.'); });
      }
    }
    draw(); window.addEventListener('hashchange',draw);
  }

  /* ───── CART ───── */
  function cart(){
    function draw(){
      var c=cartGet(), boxes=0, sub=0, sav=0;
      c.forEach(function(l){ var p=prod(l.pid); boxes+=l.q; sub+=l.q*p.price; if(p.list) sav+=l.q*(p.list-p.price); });
      var rows=c.map(function(l,i){ var p=prod(l.pid), sw=(l.pid==='cs'&&l.color!=null);
        var sq=sw?'<i class="sq" style="background:'+csSwatch(l.color)+'"></i>':(p.img?pic(p.img,'cl-i'):ph('[Roll]'));
        var d=sw?csAny(l.color):(p.spec.replace(' · ',' · '));
        return '<tr><td><div class="cl">'+sq+'<div><b>'+p.name+'</b><span>'+d+'</span><span>'+money(p.price)+' each</span></div></div></td><td><div class="qty s"><button type="button" data-m="'+i+'" aria-label="Decrease">−</button><output>'+l.q+'</output><button type="button" data-p="'+i+'" aria-label="Increase">+</button></div></td><td><b>'+money(p.price*l.q)+'</b></td><td><button class="rm" type="button" data-r="'+i+'" aria-label="Remove '+esc(p.name)+'">×</button></td></tr>'; }).join('');
      $('#cartBody').innerHTML = c.length ? '<div class="dcard"><div class="dtwrap"><table class="dtable"><thead><tr><th>Product</th><th>Quantity</th><th>Total</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div><div class="cart-back"><a class="dlink" href="'+PAGES.shop+'">← Keep shopping</a></div></div>'
        : '<div class="dcard cart-empty"><h2>Your cart is empty</h2><p>Add films from the shop.</p><a class="dbtn" href="'+PAGES.shop+'">Shop films</a></div>';
      $('#sumBody').innerHTML='<h2>Summary</h2><div class="r"><span>Subtotal · '+boxes+' box'+(boxes===1?'':'es')+'</span><span>'+money(sub)+'</span></div>'+(sav?'<div class="r sv"><span>Already included: '+tcap(D.user.tier)+' price</span><span>−'+money(sav)+' vs list</span></div>':'')+'<div class="r"><span>Shipping</span><span>Calculated at checkout</span></div><div class="r"><span>Tax</span><span>Calculated at checkout</span></div>'+
        '<div class="tot"><span>Subtotal due (before shipping &amp; tax)</span><span>'+money(sub)+'</span></div><div class="note">Order by <b>7 PM CDT</b> today and it arrives in <b>2–4 business days</b>. '+(boxes?'This order counts '+boxes+' box'+(boxes===1?'':'es')+' toward '+(tnext()?tcap(tnext().n):'your tier')+'.':'')+'</div>'+
        (c.length?'<a class="dbtn" id="co" href="'+PAGES.checkout+'">Proceed to checkout</a><div class="hint">Shipping address, payment method and review come next. You agree to the terms on the review step.</div>':'<button class="dbtn" id="co" type="button" disabled>Proceed to checkout</button>');
      badge();
    }
    $('#app').innerHTML='<h1 class="dh1" style="margin-bottom:26px">Your cart</h1><div class="cart"><div id="cartBody"></div><aside class="dcard sum" id="sumBody"></aside></div>'+
      tbc('확인 필요: 표시 가격은 계정 등급 가격이 이미 반영된 값이며 “savings”는 정가 대비 참고 금액입니다(합계에서 다시 차감하지 않음). 배송비·세금은 계산 근거가 없어 TBC로 표시합니다. 결제는 Checkout(테스트 모드)에서 진행됩니다.');
    draw();
    $('#cartBody').addEventListener('click',function(e){ var c=cartGet(), m=e.target.closest('[data-m]'), p=e.target.closest('[data-p]'), r=e.target.closest('[data-r]');
      if(m){ var i=+m.getAttribute('data-m'); c[i].q=Math.max(1,c[i].q-1); } else if(p){ var j=+p.getAttribute('data-p'); c[j].q=Math.min(99,c[j].q+1); } else if(r){ c.splice(+r.getAttribute('data-r'),1); } else return;
      cartSet(c); draw(); });
  }

  /* ───── V322 commerce (TEST MODE): 배송·결제·주문 흐름. 실제 결제/서버/저장소는 연결되지 않았습니다. 카드 정보는 이 사이트에 입력란조차 없습니다. ───── */
  function lsGet(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)); return v==null?d:v; }catch(e){ return d; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); return true; }catch(e){ return false; } }
  var K_ORD='mcDealerTestOrders_'+D.profile, K_OVR='mcDealerOrderX_'+D.profile, K_CK='mcDealerCk_'+D.profile, K_ADR='mcDealerAddr_'+D.profile, K_PRF='mcDealerProf_'+D.profile, K_SEQ='mcDealerOrdSeq';
  var CAN_CANCEL=['Pending','Processing'], CAN_REFUND=['Shipped','Delivered'];   /* 정책 미확정(TBC): 관리자가 확정해야 합니다 */
  var COUNTRIES={US:{n:'United States',reg:'State',pc:'ZIP code',re:/^\d{5}(-\d{4})?$/,rr:1},CA:{n:'Canada',reg:'Province',pc:'Postal code',re:/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,rr:1},GB:{n:'United Kingdom',reg:'County (optional)',pc:'Postcode',re:/^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/,rr:0},AU:{n:'Australia',reg:'State / territory',pc:'Postcode',re:/^\d{4}$/,rr:1},JP:{n:'Japan',reg:'Prefecture',pc:'Postal code',re:/^\d{3}-?\d{4}$/,rr:1},KR:{n:'South Korea',reg:'Province / city',pc:'Postal code',re:/^\d{5}$/,rr:0},OT:{n:'Other country',reg:'State / region (optional)',pc:'Postal code',re:/^.{2,12}$/,rr:0}};
  function fld(id,label,val,extra,type){ return '<label class="dfield"><span>'+label+'</span><input class="dinp" id="'+id+'" type="'+(type||'text')+'" value="'+esc(val||'')+'" '+(extra||'')+'><small class="err" id="'+id+'-e" role="alert"></small></label>'; }
  function addrForm(p,a){ a=a||{}; var cc=a.country||'US', c=COUNTRIES[cc]||COUNTRIES.US;
    return '<div class="afrm" data-p="'+p+'"><label class="dfield"><span>Country / region</span><select class="dsel" id="'+p+'-country">'+Object.keys(COUNTRIES).map(function(k){ return '<option value="'+k+'"'+(k===cc?' selected':'')+'>'+COUNTRIES[k].n+'</option>'; }).join('')+'</select></label>'+
      fld(p+'-name','Recipient / shop name',a.name,'autocomplete="organization"')+fld(p+'-line1','Address line 1',a.line1,'autocomplete="address-line1"')+fld(p+'-line2','Address line 2 (optional)',a.line2,'autocomplete="address-line2"')+
      '<div class="two">'+fld(p+'-city','City',a.city,'autocomplete="address-level2"')+fld(p+'-region','<b id="'+p+'-rl">'+c.reg+'</b>',a.region,'autocomplete="address-level1"')+'</div><div class="two">'+fld(p+'-postal','<b id="'+p+'-pl">'+c.pc+'</b>',a.postal,'autocomplete="postal-code"')+fld(p+'-phone','Phone',a.phone,'inputmode="tel" autocomplete="tel"')+'</div></div>'; }
  function readAddr(p){ var g=function(s){ var e=$('#'+p+'-'+s); return e?e.value.trim():''; }; return {country:g('country'),name:g('name'),line1:g('line1'),line2:g('line2'),city:g('city'),region:g('region'),postal:g('postal'),phone:g('phone')}; }
  function checkAddr(p){ var a=readAddr(p), c=COUNTRIES[a.country]||COUNTRIES.OT, ok=true, first=null;
    function bad(s,m){ var e=$('#'+p+'-'+s), x=$('#'+p+'-'+s+'-e'); if(e){ e.setAttribute('aria-invalid','true'); } if(x) x.textContent=m; ok=false; if(!first) first=e; }
    ['name','line1','city','region','postal','phone'].forEach(function(s){ var e=$('#'+p+'-'+s), x=$('#'+p+'-'+s+'-e'); if(e) e.removeAttribute('aria-invalid'); if(x) x.textContent=''; });
    if(!a.name) bad('name','Enter a recipient or shop name.'); if(!a.line1) bad('line1','Enter a street address.'); if(!a.city) bad('city','Enter a city.');
    if(c.rr&&!a.region) bad('region','Enter your '+c.reg.toLowerCase()+'.'); if(!a.postal||!c.re.test(a.postal)) bad('postal','Enter a valid '+c.pc.toLowerCase()+' for '+c.n+'.');
    var dg=a.phone.replace(/\D/g,''); if(dg.length<7||dg.length>15||/[^\d\s()+.\-]/.test(a.phone)) bad('phone','Enter a valid phone number (7–15 digits).');
    if(first) first.focus(); return ok; }
  function fmtAddr(a){ if(!a) return '—'; var c=COUNTRIES[a.country]; return [a.name,a.line1,a.line2,[a.city,a.region,a.postal].filter(Boolean).join(', '),c?c.n:a.country].filter(Boolean).map(esc).join('<br>'); }
  document.addEventListener('change',function(e){ var t=e.target; if(t&&t.tagName==='SELECT'&&/-country$/.test(t.id)){ var p=t.id.replace('-country',''), c=COUNTRIES[t.value]||COUNTRIES.OT; var r=$('#'+p+'-rl'), q=$('#'+p+'-pl'); if(r) r.textContent=c.reg; if(q) q.textContent=c.pc; } });
  function addrBook(){ var b=lsGet(K_ADR,null); if(b) return b; return D.profile==='platinum'?[{id:'a0',label:'Shop (sample data)',def:true,name:D.user.shop,line1:'1200 Main St',city:'Austin',region:'TX',postal:'78701',country:'US',phone:'(512) 555-0142'}]:[]; }
  function cartLines(){ return cartGet().map(function(l){ var p=prod(l.pid), sw=(l.pid==='cs'&&l.color!=null); var sub=sw?csAny(l.color):p.spec; return {pid:l.pid,q:l.q,unit:p.price,amt:l.q*p.price,list:p.list||null,sub:sub,color:l.color,code:l.code,name:l.name}; }); }
  function totals(L){ var s=0,v=0,b=0; L.forEach(function(l){ s+=l.amt; b+=l.q; if(l.list) v+=l.q*(l.list-l.unit); }); return {sub:s,sav:v,boxes:b}; }
  function itemsStr(L){ return L.map(function(l){ return prod(l.pid).name+' ×'+l.q; }).join(', '); }
  function nowS(){ return new Date().toLocaleString('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}); }
  function allOrders(){ var t=lsGet(K_ORD,[]), x=lsGet(K_OVR,{}); var seed=D.orders.map(function(o){ return Object.assign({sample:true},o,x[o.id]||{}); }); return t.concat(seed); }
  function ordPatch(id,patch){ var t=lsGet(K_ORD,[]), i=-1; t.forEach(function(o,n){ if(o.id===id) i=n; }); if(i>-1){ Object.assign(t[i],patch); lsSet(K_ORD,t); } else { var x=lsGet(K_OVR,{}); x[id]=Object.assign(x[id]||{},patch); lsSet(K_OVR,x); } }
  function ordGet(id){ return allOrders().filter(function(o){ return o.id===id; })[0]; }
  function ordCreate(ck,L){ var T=totals(L), n=(lsGet(K_SEQ,1000)||1000)+1; lsSet(K_SEQ,n);
    var o={id:'TEST-'+n,test:true,date:fmtD(new Date()),placed:nowS(),status:'Pending',pay:'Awaiting payment',method:ck.method,total:T.sub,sav:T.sav,lines:L.map(function(l){ return l.code!=null||l.name!=null?{pid:l.pid,q:l.q,amt:l.amt,sub:l.sub,colorCode:l.code||'',colorName:l.name||''}:{pid:l.pid,q:l.q,amt:l.amt,sub:l.sub}; }),items:itemsStr(L),ship:ck.ship,bill:ck.billSame?ck.ship:ck.bill,email:ck.email,po:ck.po||'',events:[{t:nowS(),m:'Order created (test) · payment pending'}],inq:[]};
    var t=lsGet(K_ORD,[]); t.unshift(o); lsSet(K_ORD,t); return o; }
  function ckGet(){ try{ return JSON.parse(sessionStorage.getItem(K_CK))||{}; }catch(e){ return {}; } }
  function ckSet(o){ try{ sessionStorage.setItem(K_CK,JSON.stringify(o)); }catch(e){} }
  var TMODE='<div class="tmode" role="note"><b>TEST MODE</b><span>No real payment provider is connected. Nothing is charged, shipped or sent. Orders made here are saved only in this browser.</span></div>';
  function payLabel(m){ return m==='shoppay'?'Shop Pay':m==='card'?'Credit / debit card (hosted page)':'—'; }

  function checkout(){
    var app=$('#app'), STEPS=['Shipping','Payment','Review','Confirmation'];
    function R(){ return (location.hash||'#ship').slice(1).split(':'); }
    function sumHtml(L){ var T=totals(L);
      return '<aside class="dcard sum" aria-label="Order summary"><h2>Order summary</h2>'+L.map(function(l){ var p=prod(l.pid); return '<div class="r"><span>'+esc(p.name)+' × '+l.q+(l.sub?'<small class="sl">'+esc(l.sub)+'</small>':'')+'</span><span>'+money(l.amt)+'</span></div>'; }).join('')+
        '<div class="r"><span>Subtotal · '+T.boxes+' box'+(T.boxes===1?'':'es')+'</span><span>'+money(T.sub)+'</span></div>'+(T.sav?'<div class="r sv"><span>Already included: '+tcap(D.user.tier)+' price</span><span>−'+money(T.sav)+' vs list</span></div>':'')+
        '<div class="r"><span>Shipping</span><span>To be calculated</span></div><div class="r"><span>Tax</span><span>To be calculated</span></div><div class="tot"><span>Amount due now</span><span>'+money(T.sub)+'</span></div>'+
        '<div class="note">Shipping and tax are not calculated in test mode: they need a carrier rate source and a tax service (see the integration guide). They are never invented here.</div></aside>'; }
    function frame(idx,main,L){ app.innerHTML='<h1 class="dh1" style="margin-bottom:14px">Checkout</h1>'+TMODE+steps(STEPS,idx)+'<div class="cart"><div>'+main+'</div>'+(L?sumHtml(L):'')+'</div>'; var h=$('#app h1'); if(h){ h.setAttribute('tabindex','-1'); h.focus({preventScroll:true}); } }
    function emptyView(){ app.innerHTML='<h1 class="dh1">Checkout</h1>'+TMODE+'<div class="dcard cart-empty"><h2>Your cart is empty</h2><p>Add films from the shop before checking out.</p><a class="dbtn" href="'+PAGES.shop+'">Shop films</a></div>'; }
    function go(r){ location.hash=r; }
    function render(){ var r=R(), k=r[0], ck=ckGet(), L=cartLines();
      if(k==='done'||k==='failed'||k==='cancelled') return result(k,r[1],r[2]);
      if(k==='test-pay') return hosted(r[1]);
      if(!L.length) return emptyView();
      if(k==='pay'&&!ck.ship) return go('ship'); if(k==='review'&&(!ck.ship||!ck.method)) return go(ck.ship?'pay':'ship');
      if(k==='pay') return payV(ck,L); if(k==='review') return reviewV(ck,L); shipV(ck,L); }
    function shipV(ck,L){ var book=addrBook(), s=ck.ship||(book.filter(function(a){return a.def;})[0]||{}), b=ck.bill||{};
      frame(0,'<div class="dcard ckc"><h2>Shipping address</h2>'+(book.length?'<label class="dfield"><span>Saved addresses</span><select class="dsel" id="sv"><option value="">Enter a new address</option>'+book.map(function(a,i){ return '<option value="'+i+'">'+esc(a.label||a.name)+' — '+esc(a.line1)+'</option>'; }).join('')+'</select></label>':'')+addrForm('s',s)+
        fld('ck-email','Contact email (order updates)',ck.email,'autocomplete="email" inputmode="email"','email')+fld('ck-po','PO number (optional)',ck.po,'maxlength="40"')+
        '<label class="agree"><input type="checkbox" id="bsame"'+(ck.billSame===false?'':' checked')+'><span>Billing address is the same as shipping</span></label><div id="bw"'+(ck.billSame===false?'':' hidden')+'><h2>Billing address</h2>'+addrForm('b',b)+'</div>'+
        '<div class="ckn"><a class="dlink" href="'+PAGES.cart+'">← Back to cart</a><button class="dbtn" type="button" id="nx">Continue to payment</button></div></div>',L);
      var sv=$('#sv'); if(sv) sv.addEventListener('change',function(){ var a=book[+sv.value]; if(!a) return; ['name','line1','line2','city','region','postal','phone'].forEach(function(f){ $('#s-'+f).value=a[f]||''; }); $('#s-country').value=a.country||'US'; $('#s-country').dispatchEvent(new Event('change',{bubbles:true})); });
      $('#bsame').addEventListener('change',function(){ $('#bw').hidden=this.checked; });
      $('#nx').addEventListener('click',function(){ var same=$('#bsame').checked, ok=checkAddr('s'); if(!same&&!checkAddr('b')) ok=false;
        var em=$('#ck-email'), ee=$('#ck-email-e'); em.removeAttribute('aria-invalid'); ee.textContent=''; if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em.value.trim())){ em.setAttribute('aria-invalid','true'); ee.textContent='Enter a valid email address.'; if(ok) em.focus(); ok=false; }
        if(!ok) return; var n=ckGet(); n.ship=readAddr('s'); n.billSame=same; n.bill=same?null:readAddr('b'); n.email=em.value.trim(); n.po=$('#ck-po').value.trim(); ckSet(n); go('pay'); }); }
    function payV(ck,L){ var m=ck.method||'';
      frame(1,'<div class="dcard ckc"><fieldset class="pms"><legend>Payment method</legend>'+
        [['shoppay','Shop Pay','Pay in the Shop Pay window. Requires Shopify Payments to be set up for MiracleCoat (see the integration guide).'],['card','Credit or debit card','Entered on the payment provider’s own secure hosted page (for example Stripe Checkout). MiracleCoat never receives or stores card details — there are no card fields on this site.']].map(function(x){ return '<label class="pm"><input type="radio" name="pm" value="'+x[0]+'"'+(m===x[0]?' checked':'')+'><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span></label>'; }).join('')+
        '<label class="pm dis"><input type="radio" name="pm" value="inv" disabled><span><b>Invoice / net terms</b><small>Not offered. Whether dealers get payment terms is a business policy that is still to be decided (TBC).</small></span></label></fieldset><p class="pmn" id="pmn" role="alert"></p>'+
        '<div class="ckn"><button class="dbtn line" type="button" id="bk">← Shipping</button><button class="dbtn" type="button" id="nx">Review order</button></div></div>',L);
      $('#bk').addEventListener('click',function(){ go('ship'); });
      $('#nx').addEventListener('click',function(){ var c=$('input[name=pm]:checked'); if(!c){ $('#pmn').textContent='Choose a payment method to continue.'; return; } var n=ckGet(); n.method=c.value; ckSet(n); go('review'); }); }
    function reviewV(ck,L){ var T=totals(L);
      frame(2,'<div class="dcard ckc"><h2>Review your order</h2><div class="rvg"><div><h3>Ship to</h3><p>'+fmtAddr(ck.ship)+'</p></div><div><h3>Billing</h3><p>'+(ck.billSame?'Same as shipping':fmtAddr(ck.bill))+'</p></div><div><h3>Contact</h3><p>'+esc(ck.email)+(ck.po?'<br>PO '+esc(ck.po):'')+'</p></div><div><h3>Payment</h3><p>'+payLabel(ck.method)+'</p></div></div>'+
        '<p class="dsub">Amount due now: <b>'+money(T.sub)+'</b> (shipping and tax to be calculated). Your order is created now with status <b>Pending</b> and payment <b>Awaiting payment</b>; you pay on the next screen.</p>'+
        '<label class="agree"><input type="checkbox" id="ag"><span>I agree to the <a class="dlink" href="V322terms.html" target="_blank" rel="noopener">Terms and Conditions</a> and <a class="dlink" href="V322warranty.html">Warranty Information</a>.</span></label><p class="pmn" id="pmn" role="alert"></p>'+
        '<div class="ckn"><button class="dbtn line" type="button" id="bk">← Payment</button><button class="dbtn" type="button" id="po">Place order and continue to payment</button></div></div>',L);
      $('#bk').addEventListener('click',function(){ go('pay'); });
      $('#po').addEventListener('click',function(){ if(!$('#ag').checked){ $('#pmn').textContent='Tick the box to agree before placing the order.'; return; } this.disabled=true;
        var n=ckGet(), ex=n.orderId&&ordGet(n.orderId), o;
        if(ex&&ex.pay!=='Paid (test)'){ o=ex; ordPatch(o.id,{method:n.method,total:T.sub,sav:T.sav,lines:L.map(function(l){return l.code!=null||l.name!=null?{pid:l.pid,q:l.q,amt:l.amt,sub:l.sub,colorCode:l.code||'',colorName:l.name||''}:{pid:l.pid,q:l.q,amt:l.amt,sub:l.sub};}),items:itemsStr(L),ship:n.ship,bill:n.billSame?n.ship:n.bill,email:n.email,po:n.po||''}); } else { o=ordCreate(n,L); }
        n.orderId=o.id; ckSet(n); go('test-pay:'+o.id); }); }
    function hosted(id){ var o=id&&ordGet(id); if(!o||!o.test) return go('ship');
      if(o.pay==='Paid (test)') return go('done:'+id);
      app.innerHTML='<h1 class="dh1" style="margin-bottom:14px">Payment</h1>'+TMODE+'<div class="dcard hp"><div class="hp-b">SIMULATED PAYMENT PAGE — not Stripe, not Shop Pay</div><p>In production this step is a redirect to the provider’s own hosted page ('+(o.method==='shoppay'?'Shop Pay':'Stripe Checkout or similar')+'), where the buyer enters payment details. MiracleCoat never sees them, so this page has <b>no card fields</b>. Choose what the provider would report back:</p>'+
        '<div class="kv"><div><span>Order</span><b>'+o.id+'</b></div><div><span>Amount</span><b>'+money(o.total,1)+'</b></div><div><span>Method</span><b>'+payLabel(o.method)+'</b></div></div><div class="hp-a" id="hpa"><button class="dbtn" type="button" data-r="ok">Simulate: payment approved</button><button class="dbtn line" type="button" data-r="dec">Simulate: card declined</button><button class="dbtn line" type="button" data-r="exp">Simulate: session expired</button><button class="dbtn line" type="button" data-r="can">Simulate: customer cancelled</button></div><p class="hp-s" id="hps" role="status" aria-live="polite"></p></div>';
      $('#hpa').addEventListener('click',function(e){ var b=e.target.closest('[data-r]'); if(!b) return; var r=b.getAttribute('data-r'); $$('#hpa button').forEach(function(x){ x.disabled=true; }); $('#hps').textContent='Processing payment… please do not close this page.';
        setTimeout(function(){ var ev=(ordGet(id).events||[]).slice();
          if(r==='ok'){ ev.push({t:nowS(),m:'Payment approved (test) → Processing'}); ordPatch(id,{pay:'Paid (test)',status:'Processing',events:ev}); cartSet([]); var n=ckGet(); delete n.orderId; ckSet(n); go('done:'+id); }
          else if(r==='can'){ ev.push({t:nowS(),m:'Buyer left the payment page (test)'}); ordPatch(id,{pay:'Unpaid',events:ev}); go('cancelled:'+id); }
          else { ev.push({t:nowS(),m:r==='exp'?'Payment session expired (test)':'Payment declined (test)'}); ordPatch(id,{pay:'Failed',events:ev}); go('failed:'+id+':'+r); } },700); }); }
    function result(k,id,why){ var o=id&&ordGet(id); if(!o) return go('ship'); var h='<h1 class="dh1" style="margin-bottom:14px">'+(k==='done'?'Order placed':k==='failed'?'Payment failed':'Payment not completed')+'</h1>'+TMODE+steps(STEPS,k==='done'?3:2);
      var kv='<div class="kv"><div><span>Order number</span><b>'+o.id+'</b></div><div><span>Amount</span><b>'+money(o.total,1)+'</b></div><div><span>Status</span><b>'+badgeH(o.status)+'</b></div><div><span>Payment</span><b>'+badgeH(o.pay)+'</b></div></div>';
      if(k==='done') app.innerHTML=h+'<div class="dcard ckc res ok"><h2>Thank you — this is a TEST order</h2><p>Payment was simulated as approved. No money moved and nothing will be shipped. In production this screen appears only after the server confirms payment from the provider’s webhook.</p>'+kv+'<p class="dsub">Ship to:<br>'+fmtAddr(o.ship)+'</p><div class="ckn"><a class="dbtn" href="'+PAGES.orders+'#'+o.id+'">View order</a><a class="dbtn line" href="'+PAGES.shop+'">Continue shopping</a></div></div>';
      else if(k==='failed') app.innerHTML=h+'<div class="dcard ckc res bad"><h2>'+(why==='exp'?'The payment session expired':'The payment was declined')+'</h2><p>You have not been charged (test). Your cart is unchanged and order '+o.id+' stays Pending with payment Failed. Try again, or use another payment method.</p>'+kv+'<div class="ckn"><a class="dbtn" href="#test-pay:'+o.id+'">Try payment again</a><a class="dbtn line" href="#pay">Change payment method</a><a class="dlink" href="'+PAGES.cart+'">Back to cart</a></div></div>';
      else app.innerHTML=h+'<div class="dcard ckc res"><h2>You left the payment page</h2><p>No payment was made. Your cart is kept and order '+o.id+' is Pending with payment Unpaid. You can resume, or cancel the order from Orders.</p>'+kv+'<div class="ckn"><a class="dbtn" href="#test-pay:'+o.id+'">Resume payment</a><a class="dbtn line" href="'+PAGES.orders+'#'+o.id+'">View order</a><a class="dlink" href="'+PAGES.cart+'">Back to cart</a></div></div>'; var hh=$('#app h1'); hh.setAttribute('tabindex','-1'); hh.focus({preventScroll:true}); }
    window.addEventListener('hashchange',function(){ render(); window.scrollTo(0,0); }); render(); }

  /* ───── ORDERS (V322: 테스트 주문 + 상태·결제·취소/환불 요청·문의) ───── */
  function orders(){
    var ALL=allOrders(), hd='<div class="dhead"><div><div class="deyebrow">ORDERS</div><h1 class="dh1">My orders</h1><p class="dlede">Follow each order from placement to delivery. Order status and payment status are shown separately.</p></div><a class="dbtn line" href="'+PAGES.shop+'">Shop films</a></div>';
    if(!ALL.length){ $('#app').innerHTML=hd+'<div class="dcard">'+empty('No orders yet','Orders you place will appear here with their status, payment and shipment progress.',PAGES.shop,'Shop films')+'</div>'; return; }
    var FM={all:'All',pending:'Pending',processing:'Processing',shipped:'Shipped',delivered:'Delivered',cancelled:'Cancelled',refunded:'Refunded'}, h0=(location.hash||'').slice(1), st={f:FM[h0]||'All',q:'',sel:FM[h0]?ALL[0].id:(h0||ALL[0].id)};
    $('#app').innerHTML=hd+'<dl class="dsum" id="osum" aria-label="Order summary"></dl>'+
      '<div class="sbar" id="o-list"><div class="dchips" id="of">'+['All','Pending','Processing','Shipped','Delivered','Cancelled','Refunded'].map(function(c){return '<button class="dchip" type="button" data-f="'+c+'" aria-pressed="'+(c===st.f)+'">'+c+'</button>';}).join('')+'</div><div class="srch"><input id="oq" type="search" placeholder="Search order # or product" aria-label="Search orders"></div></div>'+
      '<div class="split"><div class="dcard dtwrap"><table class="dtable"><thead><tr><th>Order</th><th>Date</th><th>Items</th><th>Total</th><th>Order status</th><th>Payment</th></tr></thead><tbody id="ob"></tbody></table></div><aside class="dcard dpanel" id="od" aria-live="polite"></aside></div>'+
      tbc('확인 필요: 기존 샘플 주문(#10601 등)은 영상 기준 데이터이며 결제·배송 상세(운송장, 인보이스 형식)는 확인되지 않았습니다. TEST- 주문은 이 브라우저에만 저장되는 테스트 데이터입니다. 취소/환불 가능 상태, 운송장 연동, 인보이스 PDF는 관리자 정책/서버 구현이 필요합니다.');
    function list(){ var q=st.q.toLowerCase(); return allOrders().filter(function(o){ return (st.f==='All'||o.status===st.f) && (!q || ('#'+o.id+' '+o.items).toLowerCase().indexOf(q)>-1 || o.id.toLowerCase().indexOf(q.replace('#',''))>-1); }); }
    function draw(){
      var L=list(); if(L.length && !L.some(function(o){return o.id===st.sel;})) st.sel=L[0].id;
      $('#ob').innerHTML=L.length?L.map(function(o){ return '<tr data-row data-id="'+o.id+'" aria-selected="'+(o.id===st.sel)+'" tabindex="0"><td data-label="Order"><b>#'+o.id+'</b>'+(o.test?'<small>Test order</small>':'')+'</td><td data-label="Date">'+o.date+'</td><td data-label="Items">'+esc(o.items)+'</td><td data-label="Total">'+money(o.total,1)+'</td><td data-label="Order status">'+badgeH(o.status)+((o.cancelReq||o.refundReq)?'<small class="oreq">'+(o.refundReq?'Refund':'Cancellation')+' requested</small>':'')+'</td><td data-label="Payment">'+payH(o.pay)+'</td></tr>'; }).join('')
        :'<tr><td colspan="6" style="text-align:center;padding:30px;color:#6b6b68">No orders match.</td></tr>';
      (function(){ var A=allOrders(); $('#osum').innerHTML=sumH([['Total orders',A.length],['In progress',A.filter(function(x){return ['Pending','Processing','Shipped'].indexOf(x.status)>-1;}).length,'Pending · Processing · Shipped'],['Delivered',A.filter(function(x){return x.status==='Delivered';}).length],['Open requests',A.filter(function(x){return x.cancelReq||x.refundReq;}).length,'Cancellation / refund']]); })();
      var o=ordGet(st.sel);
      if(!L.length||!o){ $('#od').innerHTML='<div class="k">Select an order to see details.</div>'; return; }
      var dead=o.status==='Cancelled'||o.status==='Refunded', cur=o.test?{Pending:0,Processing:1,Shipped:2,Delivered:3}[o.status]:{Processing:0,Shipped:2,Delivered:3}[o.status];
      var canC=CAN_CANCEL.indexOf(o.status)>-1&&!o.cancelReq, canR=CAN_REFUND.indexOf(o.status)>-1&&!o.refundReq&&(o.test?o.pay==='Paid (test)':true);
      var payNow=o.test&&o.pay!=='Paid (test)'&&o.status==='Pending';
      var reqH=(o.cancelReq?'<div class="req"><b>Cancellation requested</b> '+o.cancelReq+' — waiting for MiracleCoat review. (Test mode: not sent anywhere.)</div>':'')+(o.refundReq?'<div class="req"><b>Refund requested</b> '+o.refundReq+' — waiting for review. (Test mode: not sent anywhere.)</div>':'');
      $('#od').innerHTML='<a class="oback" href="#o-list" data-back="#o-list">← All orders</a><div class="top"><div><div class="k">Order'+(o.test?' · TEST':o.sample?' · SAMPLE':'')+'</div><h2>#'+o.id+'</h2><div class="sub">Placed '+o.placed+(o.po?' · PO '+esc(o.po):' · PO —')+'</div></div></div>'+
        '<div class="stat2"><div><span>Order status</span><b>'+badgeH(o.status)+'</b></div><div><span>Payment</span><b>'+payH(o.pay)+'</b></div><div><span>Method</span><b>'+(o.method?payLabel(o.method):'—')+'</b></div></div>'+
        (dead?'<p class="sub">This order is '+o.status.toLowerCase()+'.</p>':steps(['Placed','Paid','Shipped','Delivered'],cur,[o.placed]))+
        '<div class="oact">'+(payNow?'<a class="dbtn sm" href="'+PAGES.cart.replace('cart','checkout')+'#test-pay:'+o.id+'">Pay now</a><button class="dbtn line sm" type="button" id="reo">Reorder</button>':'<button class="dbtn sm" type="button" id="reo">Reorder</button>')+'<button class="dbtn line sm" type="button" id="inv">Download invoice</button>'+(canC?'<button class="dbtn line sm" type="button" id="rqc">Request cancellation</button>':'')+(canR?'<button class="dbtn line sm" type="button" id="rqr">Request refund</button>':'')+'<a class="dlink" href="'+PAGES.claims+'#defect:'+o.id+'">Report a defect</a></div>'+
        '<p class="osub">Cancellation is offered while an order is Pending or Processing; refunds after it has shipped. These rules are placeholders until MiracleCoat confirms its policy.</p>'+
        '<section class="osec"><h3>Items</h3><div class="oitems">'+o.lines.map(function(l){ var p=prod(l.pid); return '<div><span><b>'+p.name+' × '+l.q+'</b>'+(l.sub?'<small>'+esc(l.sub)+'</small>':'')+'</span><b style="font-weight:500">'+money(l.amt)+'</b></div>'; }).join('')+'</div>'+
        '<div class="otot"><span>'+(o.test?'Subtotal (shipping &amp; tax to be calculated)':'Total')+'</span><span>'+money(o.total,1)+'</span></div></section>'+
        '<section class="osec"><h3>Shipping</h3><div class="sub">Ship to: '+(o.ship?fmtAddr(o.ship).replace(/<br>/g,' · '):'Shop · 1200 Main St, Austin, TX (sample)')+(o.arrives?' · arrives '+o.arrives:'')+'</div>'+
        (o.status==='Shipped'||o.status==='Delivered'?'<div class="sub">Tracking: not available — carrier tracking is not connected yet (shows here once an integration exists).</div>':'')+'</section>'+
        '<section class="osec"><h3>Requests &amp; questions</h3>'+(reqH||((o.inq&&o.inq.length)?'':'<p class="sub">No cancellation, refund or question on this order.</p>'))+
        '<div class="inq"><label class="dfield"><span>Question about this order</span><textarea class="dtxt" id="iq" rows="3" maxlength="1000" placeholder="Write your question"></textarea></label><button class="dbtn line sm" type="button" id="isb">Save message</button><small> Test mode: stored in this browser only; no email is sent.</small>'+
        (o.inq&&o.inq.length?'<ul class="iql">'+o.inq.map(function(m){ return '<li><small>'+m.t+'</small> '+esc(m.m)+'</li>'; }).join('')+'</ul>':'')+'</div></section>'+
        (o.events&&o.events.length?'<details class="evs"><summary>Order history</summary><ul>'+o.events.slice().reverse().map(function(e){ return '<li><small>'+e.t+'</small> '+esc(e.m)+'</li>'; }).join('')+'</ul></details>':'')+
        (o.test?'<details class="evs tt"><summary>Test tools (simulate back-office updates)</summary><p class="sub">These stand in for admin / carrier / payment webhooks that need a real server.</p><div class="oact">'+['Processing','Shipped','Delivered'].map(function(s){ return '<button class="dbtn line sm" type="button" data-sim="'+s+'">Mark '+s+'</button>'; }).join('')+(o.cancelReq?'<button class="dbtn line sm" type="button" data-sim="Cancelled">Approve cancellation</button>':'')+(o.refundReq?'<button class="dbtn line sm" type="button" data-sim="Refunded">Approve refund</button>':'')+'</div></details>':'');
      function ev(m){ return (o.events||[]).concat([{t:nowS(),m:m}]); }
      $('#inv').addEventListener('click',function(){ toast('Mock: invoice PDF for #'+o.id+' is not generated in this mockup.'); });
      $('#reo').addEventListener('click',function(){ o.lines.forEach(function(l){ cartAdd(l.pid,l.q,l.pid==='cs'?csReorder(l.sub):null); }); toast('Items from #'+o.id+' added to cart.'); });
      var rc=$('#rqc'); if(rc) rc.addEventListener('click',function(){ ordPatch(o.id,{cancelReq:nowS(),events:ev('Cancellation requested')}); draw(); toast('Cancellation request saved (test mode).'); });
      var rr=$('#rqr'); if(rr) rr.addEventListener('click',function(){ ordPatch(o.id,{refundReq:nowS(),events:ev('Refund requested')}); draw(); toast('Refund request saved (test mode).'); });
      $('#isb').addEventListener('click',function(){ var v=$('#iq').value.trim(); if(!v){ toast('Write a message first.'); return; } ordPatch(o.id,{inq:(o.inq||[]).concat([{t:nowS(),m:v}])}); draw(); toast('Message saved in this browser (not sent).'); });
      $$('[data-sim]').forEach(function(b){ b.addEventListener('click',function(){ var s=b.getAttribute('data-sim'), pt={status:s,events:ev('Status set to '+s+' (test tool)')}; if(s==='Refunded') pt.pay='Refunded (test)'; if(s==='Cancelled'&&o.pay==='Paid (test)') pt.pay='Refund pending (test)'; ordPatch(o.id,pt); draw(); }); });
    }
    draw();
    window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1); if(FM[h]){ st.f=FM[h]; } else if(h){ st.sel=h; st.f='All'; } else return; $$('#of .dchip').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-f')===st.f);}); draw(); });
    $('#of').addEventListener('click',function(e){ var b=e.target.closest('[data-f]'); if(!b) return; st.f=b.getAttribute('data-f'); $$('#of .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); draw(); });
    $('#oq').addEventListener('input',function(e){ st.q=e.target.value.trim(); draw(); });
    $('#ob').addEventListener('click',function(e){ var r=e.target.closest('[data-id]'); if(r){ st.sel=r.getAttribute('data-id'); draw(); jumpTo('#od'); } });
    $('#ob').addEventListener('keydown',function(e){ if(e.key==='Enter'){ var r=e.target.closest('[data-id]'); if(r){ st.sel=r.getAttribute('data-id'); draw(); jumpTo('#od'); } } });
    $('#od').addEventListener('click',function(e){ var b=e.target.closest('[data-back]'); if(b){ e.preventDefault(); var t=$(b.getAttribute('data-back')); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); } });
  }

  /* ───── WARRANTY (registrations) ───── */
  function warranty(){
    if(!D.regs.length){ $('#app').innerHTML='<div class="dhead"><div><div class="deyebrow">WARRANTY</div><h1 class="dh1">My registrations</h1></div><a class="dbtn" href="'+PAGES.register+'">+ Register warranty</a></div><div class="dcard">'+empty('No warranties registered yet','Register every install after it is done: scan the roll barcode, add the car and the panels. Only registered cars are covered.',PAGES.register,'Register a warranty')+'</div>'; return; }
    var h=(location.hash||'').slice(1), st={f:'All',q:'',sel:(D.regs.filter(function(r){return r.vin===h;})[0]||D.regs[0]).vin};
    $('#app').innerHTML='<div class="dhead"><div><div class="deyebrow">WARRANTY</div><h1 class="dh1">My registrations</h1><p class="dlede">Every registered install and the warranty that covers it. Only registered cars are covered.</p></div><a class="dbtn" href="'+PAGES.register+'">+ Register warranty</a></div><dl class="dsum" id="wsum" aria-label="Warranty summary"></dl>'+
      '<div class="sbar" id="w-list"><div class="dchips" id="wf">'+['All','Miracle Clear 8mil','Miracle Clear Satin','Miracle Phantom','Miracle ColorShield','Miracle Vision','Miracle Eternal'].map(function(c){return '<button class="dchip" type="button" data-f="'+c+'" aria-pressed="'+(c==='All')+'">'+c+'</button>';}).join('')+'</div><div class="srch"><input id="wq" type="search" placeholder="Search VIN, customer, card code, model" aria-label="Search registrations"></div></div>'+
      '<div class="pcount" id="wc"></div><div class="split"><div class="dcard dtwrap"><table class="dtable"><thead><tr><th>Vehicle</th><th>Film</th><th>VIN</th><th>Installed</th><th>Warranty status</th></tr></thead><tbody id="wb"></tbody></table></div><aside class="dcard dpanel" id="wd" aria-live="polite"></aside></div>'+
      tbc('확인 필요: 영상에 상세가 보인 등록은 Tesla Model Y(카드 48213)뿐입니다. 나머지 등록의 카드 코드·롤 바코드·패널은 보이지 않아 “—”로 표시합니다. 보증 만료일은 “10년” 문구에 따라 설치일 + 10년으로 계산했습니다. 총 214건 중 7건 표시는 영상의 “[sample]” 문구 그대로입니다. “Resend card”는 영상에서 [TBC]로 표기되어 동작하지 않습니다.');
    function list(){ var q=st.q.toLowerCase(); return D.regs.filter(function(r){ var fm=st.f==='All'||r.film.indexOf(st.f)>-1;
      return fm && (!q || [r.veh,r.cust,r.vin,r.card||'',r.film].join(' ').toLowerCase().indexOf(q)>-1); }); }
    function draw(){
      var L=list(); if(L.length && !L.some(function(r){return r.vin===st.sel;})) st.sel=L[0].vin;
      $('#wc').textContent=L.length+' of 214 registrations [sample]';
      $('#wsum').innerHTML=sumH([['Registered cars',D.regs.length,'Listed here'],['Active',D.regs.filter(function(x){return x.status==='Active';}).length],['Claim open',D.regs.filter(function(x){return x.status==='Claim open';}).length],['Coverage','10 years','From installation date']]);
      $('#wb').innerHTML=L.length?L.map(function(r){ return '<tr data-row data-id="'+r.vin+'" aria-selected="'+(r.vin===st.sel)+'" tabindex="0"><td data-label="Vehicle"><b>'+r.veh+'</b><small>'+r.cust+'</small></td><td data-label="Film">'+r.film.replace(', ','<br>')+'</td><td data-label="VIN">…'+r.vin+'</td><td data-label="Installed">'+r.inst+'</td><td data-label="Warranty status">'+badgeH(r.status)+'</td></tr>'; }).join('')
        :'<tr><td colspan="5" style="text-align:center;padding:30px;color:#6b6b68">No registrations match.</td></tr>';
      var r=D.regs.filter(function(x){return x.vin===st.sel;})[0];
      if(!L.length||!r){ $('#wd').innerHTML='<div class="k">Select a registration to see details.</div>'; return; }
      var until=r.until||fmtD(addMonthsYears(r.inst,10));
      var rel=D.claims.filter(function(c){ return c.about.indexOf('…'+r.vin)>-1; });
      $('#wd').innerHTML='<a class="oback" href="#w-list" data-back="#w-list">← All registrations</a><div class="top"><div><div class="k">Warranty card</div><h2>'+(r.card||'—')+'</h2></div>'+badgeH(r.status)+'</div>'+
        '<div class="cover"><span>Covered until</span><b>'+until+'</b></div>'+
        '<div class="oact"><a class="dbtn sm" href="'+PAGES.claims+'#warranty:'+r.vin+'">File a warranty claim</a><button class="dbtn line sm" type="button" id="corr">Request a correction</button></div>'+
        '<section class="osec"><h3>Vehicle &amp; customer</h3><div class="kv"><div><span>Customer</span><b>'+r.cust+'</b></div><div><span>Vehicle</span><b>'+r.veh+'</b></div><div><span>VIN (last 5)</span><b>'+r.vin+'</b></div><div><span>Installed</span><b>'+r.inst+'</b></div></div></section>'+
        '<section class="osec"><h3>Film &amp; panels</h3><div class="kv"><div><span>Film</span><b>'+r.film+'</b></div><div><span>Roll barcode</span><b>'+(r.barcode||'—')+'</b></div><div class="full"><span>Panels</span><b>'+(r.panels||'—')+'</b></div></div></section>'+
        (rel.length?'<section class="osec"><h3>Related claims</h3>'+rel.map(function(c){ return '<a class="orel" href="'+PAGES.claims+'#mine:'+c.ref+'"><b>'+c.ref+'</b><span>'+esc(c.about)+'</span>'+badgeH(c.status)+'</a>'; }).join('')+'</section>':'')+
        '<section class="osec"><h3>Help</h3><p class="sub">Registered data can’t be edited directly — request a correction. <button class="dlink" type="button" id="resend">Resend card</button></p></section>';
      $('#corr').addEventListener('click',function(){ toast('Mock: correction request is not sent (registered data can’t be edited directly).'); });
      $('#resend').addEventListener('click',function(){ toast('Resend card is not available yet.'); });
    }
    draw();
    window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1); if(D.regs.some(function(r){return r.vin===h;})){ st.sel=h; st.f='All'; st.q=''; $('#wq').value=''; $$('#wf .dchip').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-f')==='All');}); draw(); } });
    $('#wf').addEventListener('click',function(e){ var b=e.target.closest('[data-f]'); if(!b) return; st.f=b.getAttribute('data-f'); $$('#wf .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); draw(); });
    $('#wq').addEventListener('input',function(e){ st.q=e.target.value.trim(); draw(); });
    function pick(e){ var r=e.target.closest('[data-id]'); if(r){ st.sel=r.getAttribute('data-id'); draw(); jumpTo('#wd'); } }
    $('#wb').addEventListener('click',pick);
    $('#wd').addEventListener('click',function(e){ var b=e.target.closest('[data-back]'); if(b){ e.preventDefault(); var t=$(b.getAttribute('data-back')); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); } }); $('#wb').addEventListener('keydown',function(e){ if(e.key==='Enter') pick(e); });
  }

  /* ───── REGISTER WARRANTY ───── */
  function register(){
    var FILMS=['Miracle Clear 8mil','Miracle Clear 9mil','Miracle Clear Satin','Miracle Phantom','Miracle ColorShield','Miracle Vision','Miracle Eternal'], PANELS=['Front bumper','Hood','Front left fender','Front right fender','Front left door','Rear left door'];
    var MAKES=['Tesla','BMW','Porsche','Rivian','Ford','Lucid','Audi'];
    var st=D.profile==='platinum'?{bar:'MC-COAT-2410-0882',barOk:true,card:'48213',cardOk:true,name:'Alex Kim',email:'',make:'Tesla',model:'Model Y',vin:'48213',date:'2026-11-10',films:['Miracle Clear 8mil'],panels:['Front bumper','Hood','Front left fender','Front right fender'],done:false}:{bar:'',barOk:false,card:'',cardOk:false,name:'',email:'',make:'',model:'',vin:'',date:'',films:[],panels:[],done:false};
    function chips(list,sel,key){ return '<div class="dchips" data-k="'+key+'">'+list.map(function(x){ var on=sel.indexOf(x)>-1; return '<button type="button" class="dtog" data-v="'+x+'" aria-pressed="'+on+'">'+(on?'✓ ':'+ ')+x+'</button>'; }).join('')+'</div>'; }
    function draw(){
      if(st.done){ $('#app').innerHTML='<div class="dcard rw-done"><div class="okmark" aria-hidden="true">✓</div><h1 class="dh1" style="font-size:34px">Warranty registered</h1><p style="color:var(--d-ink2)">'+esc(st.make+' '+st.model)+' · VIN …'+esc(st.vin)+' · '+esc(st.name)+' · card '+esc(st.card)+'<br>Covered until '+fmtD(addMonthsYears(st.date,10))+' (10 years)</p><p><a class="dbtn" href="'+PAGES.warranty+'">My registrations</a> <button class="dbtn line" type="button" id="again">Register another</button></p>'+
        tbc('확인 필요: “Registered(완료)” 화면은 영상에서 상태 토글로만 확인되어 내용이 보이지 않았습니다. 위 화면은 최소 구성이며 실제로 저장되지 않습니다(목업).')+'</div>'; $('#again').addEventListener('click',function(){ st.done=false; draw(); }); return; }
      var ready=st.barOk&&st.cardOk&&st.name.trim()&&st.make&&st.model.trim()&&/^[A-Za-z0-9]{5}$/.test(st.vin)&&st.date&&st.films.length&&st.panels.length;
      $('#app').innerHTML='<div class="dhead"><div><div class="deyebrow">WARRANTY</div><h1 class="dh1">Register a warranty</h1></div><a class="dlink" href="'+PAGES.warranty+'">My registrations →</a></div>'+
      '<form class="rw" id="rf" novalidate><div>'+
      '<section class="dcard rw-step"><h2>1. Film roll and warranty card</h2><div class="sub">Both are checked before you can register.</div>'+
        '<label class="dfield"><span>Film barcode <i>*</i></span></label><div class="rw-bar" style="display:flex;gap:10px;margin-top:-12px"><input class="dinp" id="bar" value="'+esc(st.bar)+'" autocomplete="off"><button type="button" class="dbtn line" id="chkB">Check</button></div>'+
        '<div class="dhelp">Printed on the inside of the roll core.</div>'+(st.barOk?'<div class="dok">'+(D.profile==='platinum'?'✓ Miracle Clear 8mil · shipped to your shop Oct 24 (order #10540)':'✓ Barcode format is valid (mock check — no order data is connected)')+'</div>':'<div class="derr" id="barE" role="alert">'+(st.barMsg||'Check the barcode to continue.')+'</div>')+
        '<label class="dfield" style="margin-top:20px"><span>Warranty card code <i>*</i></span></label><div style="display:flex;gap:10px;margin-top:-12px"><input class="dinp" id="card" value="'+esc(st.card)+'" inputmode="numeric" maxlength="5" autocomplete="off"><button type="button" class="dbtn line" id="chkC">Check</button></div>'+
        '<div class="dhelp">5-digit code on the card you give the customer.</div>'+(st.cardOk?'<div class="dok">✓ Card '+esc(st.card)+' is unused and ready</div>':'<div class="derr" role="alert">'+(st.cardMsg||'Check the card code to continue.')+'</div>')+'</section>'+
      '<section class="dcard rw-step"><h2>2. Customer and vehicle</h2><div class="g2"><label class="dfield"><span>Customer name <i>*</i></span><input class="dinp" id="nm" value="'+esc(st.name)+'"></label>'+
        '<label class="dfield"><span>Customer email</span><input class="dinp" id="em" type="email" placeholder="Optional" value="'+esc(st.email)+'"></label>'+
        '<label class="dfield"><span>Vehicle make <i>*</i></span><select class="dsel" id="mk">'+(st.make?'':'<option value="">Select a make</option>')+MAKES.map(function(m){return '<option'+(m===st.make?' selected':'')+'>'+m+'</option>';}).join('')+'</select></label>'+
        '<label class="dfield"><span>Vehicle model <i>*</i></span><input class="dinp" id="md" value="'+esc(st.model)+'"></label>'+
        '<label class="dfield"><span>VIN · last 5 <i>*</i></span><input class="dinp" id="vn" value="'+esc(st.vin)+'" maxlength="5"></label>'+
        '<label class="dfield"><span>Date of installation <i>*</i></span><input class="dinp" id="dt" type="date" value="'+st.date+'"></label></div></section>'+
      '<section class="dcard rw-step"><h2>3. Film installed</h2><div class="sub">Pick every film used on this car.</div>'+chips(FILMS,st.films,'films')+'</section>'+
      '<section class="dcard rw-step"><h2>4. Panels</h2><div class="sub">Pick every panel covered.</div>'+chips(PANELS,st.panels,'panels')+
        tbc('확인 필요: 영상에서 3번(Film installed) 아래가 잘려 있어 필름 선택지(4개 이후)와 패널 선택 단계는 확인되지 않았습니다. 필름은 보이는 4개만, 패널은 Summary와 Claims 화면에 등장한 이름만 사용한 임시 구성입니다.')+'</section></div>'+
      '<aside class="dcard rw-sum"><h2>Summary</h2><dl><dt>Vehicle</dt><dd>'+esc(st.make+' '+st.model)+' · VIN …'+esc(st.vin)+'</dd><dt>Customer</dt><dd>'+esc(st.name)+' · card '+esc(st.card)+'</dd><dt>Film</dt><dd>'+esc(st.films.join(', ')||'—')+'</dd><dt>Panels</dt><dd>'+esc(st.panels.join(', ')||'—')+'</dd><dt>Covered until</dt><dd>'+(st.date?fmtD(addMonthsYears(st.date,10))+' (10 years)':'—')+'</dd></dl>'+
        '<button class="dbtn" type="submit" id="go"'+(ready?'':' disabled')+'>Register warranty</button><div class="hint">'+(ready?'Ready to register.':'Complete the steps to register.')+'</div></aside></form>';
      bind();
    }
    function keep(){ st.name=$('#nm').value; st.email=$('#em').value; st.make=$('#mk').value; st.model=$('#md').value; st.vin=$('#vn').value; st.date=$('#dt').value; st.bar=$('#bar').value; st.card=$('#card').value; }
    function bind(){
      var f=$('#rf'); f.addEventListener('change',function(e){ if(e.target.id==='bar'||e.target.id==='card') return; keep(); draw(); var a=W.getElementById(e.target.id); if(a&&a.focus) a.focus(); });
      $('#bar').addEventListener('input',function(){ if(st.barOk){ st.barOk=false; st.barMsg=''; keep(); var v=$('#bar').value; draw(); var b=$('#bar'); b.focus(); b.setSelectionRange(v.length,v.length); } });
      $('#card').addEventListener('input',function(){ if(st.cardOk){ st.cardOk=false; st.cardMsg=''; keep(); var v=$('#card').value; draw(); var b=$('#card'); b.focus(); b.setSelectionRange(v.length,v.length); } });
      $('#chkB').addEventListener('click',function(){ keep(); var ok=/^MC-(COAT|COATP|M|PH)-\d{4}-\d{4}$/i.test(st.bar.trim()); st.barOk=ok; st.barMsg=ok?'':'Barcode not found for your shop (mock check: format MC-COAT-2410-0882).'; draw(); });
      $('#chkC').addEventListener('click',function(){ keep(); var c=st.card.trim(); var ok=/^\d{5}$/.test(c)&&c!=='47990'; st.cardOk=ok; st.cardMsg=ok?'':(c==='47990'?'Card 47990 is already registered.':'Enter the 5-digit card code (mock check).'); draw(); });
      $$('[data-k]').forEach(function(box){ box.addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; keep(); var arr=st[box.getAttribute('data-k')], v=b.getAttribute('data-v'), i=arr.indexOf(v); if(i>-1) arr.splice(i,1); else arr.push(v); draw(); }); });
      f.addEventListener('submit',function(e){ e.preventDefault(); if($('#go').disabled) return; keep(); st.done=true; draw(); W.documentElement.scrollTop=0; toast('Mock: registration is not saved to a server.'); });
    }
    draw();
  }

  /* ───── CLAIMS ───── */
  function claims(){
    var tab='mine', arg=''; (function(){ var h=(location.hash||'').slice(1).split(':'); if(['mine','warranty','defect'].indexOf(h[0])>-1){ tab=h[0]; arg=h[1]||''; } })();
    var sel=(tab==='mine'&&arg)?arg:'D-2041';
    $('#app').innerHTML='<div class="dhead"><div><div class="deyebrow">CLAIMS</div><h1 class="dh1">Claims &amp; defect reports</h1><p class="dlede">Track the claims you have filed. Start a new warranty claim or film defect report from the buttons on the right.</p></div><div class="dact"><button class="dbtn" type="button" data-go="warranty">File a warranty claim</button><button class="dbtn line" type="button" data-go="defect">Report a film defect</button></div></div><div class="tabs" role="tablist" id="tabs">'+
      [['mine','My claims'],['warranty','New warranty claim'],['defect','Report a film defect']].map(function(t){ return '<button type="button" role="tab" data-t="'+t[0]+'" aria-selected="'+(t[0]===tab)+'">'+t[1]+'</button>'; }).join('')+'</div><div id="tp"></div>'+
      tbc('확인 필요: 클레임 규정은 영상 주석(“Installer Guide·판매 약관: 수령 후 60일 이내 결함 신고, 크레딧 계산은 예시”)을 따릅니다. “We reply within [2 business days]”는 영상에서 대괄호(미확정) 표기 그대로입니다. 제출은 서버에 전송되지 않는 목업입니다.');
    function setTab(t,a){ tab=t; arg=a||''; history.replaceState(null,'','#'+t+(a?':'+a:'')); $$('#tabs [data-t]').forEach(function(b){ b.setAttribute('aria-selected',b.getAttribute('data-t')===t); }); draw(); }
    $('#tabs').addEventListener('click',function(e){ var b=e.target.closest('[data-t]'); if(b) setTab(b.getAttribute('data-t')); });
    $$('#app .dact [data-go]').forEach(function(a){ a.addEventListener('click',function(){ setTab(a.getAttribute('data-go')); }); });
    var cf='All', cq='';
    window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1).split(':'); if(['mine','warranty','defect'].indexOf(h[0])>-1){ tab=h[0]; arg=h[1]||''; if(tab==='mine'&&arg) sel=arg; $$('#tabs [data-t]').forEach(function(b){ b.setAttribute('aria-selected',b.getAttribute('data-t')===tab); }); draw(); } });
    function draw(){ if(tab==='mine') mine(); else if(tab==='warranty') wclaim(); else dclaim(); }

    function mine(){
      if(!D.claims.length){ $('#tp').innerHTML='<div class="dcard">'+empty('No claims yet','You have not filed any warranty claims or film defect reports. Claims you file will be tracked here.',null)+'</div>'; $$('#tp [data-go]').forEach(function(a){ a.addEventListener('click',function(e){ e.preventDefault(); setTab(a.getAttribute('data-go')); }); }); return; }
      var c=D.claims.filter(function(x){return x.ref===sel;})[0]||D.claims[0];
      var OPEN=function(x){ return ['Approved','Declined'].indexOf(x.status)<0; };
      var stats=[]; D.claims.forEach(function(x){ if(stats.indexOf(x.status)<0) stats.push(x.status); });
      var q=cq.toLowerCase(), L=D.claims.filter(function(x){ return (cf==='All'||x.status===cf) && (!q||[x.ref,x.type,x.about,x.status].join(' ').toLowerCase().indexOf(q)>-1); });
      if(L.length&&!L.some(function(x){return x.ref===c.ref;})) c=L[0];
      $('#tp').innerHTML='<dl class="dsum" aria-label="Claim summary">'+sumH([['Total claims',D.claims.length],['Open',D.claims.filter(OPEN).length,'Not yet approved or declined'],['Action needed',D.claims.filter(function(x){return x.ask;}).length,'Waiting on you'],['Closed',D.claims.filter(function(x){return !OPEN(x);}).length,'Approved · Declined']])+'</dl>'+
        '<div class="sbar" id="c-list"><div class="dchips" id="cfl">'+['All'].concat(stats).map(function(t){ return '<button class="dchip" type="button" data-f="'+t+'" aria-pressed="'+(t===cf)+'">'+t+'</button>'; }).join('')+'</div><div class="srch"><input id="cqi" type="search" value="'+esc(cq)+'" placeholder="Search ref, type or product" aria-label="Search claims"></div></div>'+
        '<div class="dcard dtwrap"><table class="dtable"><thead><tr><th>Ref</th><th>Type</th><th>About</th><th>Submitted</th><th>Status</th></tr></thead><tbody>'+(L.length?L.map(function(x){ return '<tr data-row data-id="'+x.ref+'" aria-selected="'+(x.ref===c.ref)+'" tabindex="0"><td data-label="Ref"><b>'+x.ref+'</b></td><td data-label="Type">'+x.type+'</td><td data-label="About">'+x.about+'</td><td data-label="Submitted">'+x.date+'</td><td data-label="Status">'+badgeH(x.status)+(x.ask?'<small class="oreq">Action needed</small>':'')+'</td></tr>'; }).join(''):'<tr><td colspan="5" style="text-align:center;padding:30px;color:#6b6b68">No claims match.</td></tr>')+'</tbody></table></div>'+
        (L.length?'<section class="dcard cdet" id="cdet" aria-live="polite"><a class="oback" href="#c-list" data-back="#c-list">← All claims</a><div class="top"><div><div class="k">'+c.type+' · '+c.ref+'</div><h2>'+c.about.replace(/ · (…\d+|[^·]*bubbling.*)$/,'').replace(/^(.*)$/,'$1')+'</h2></div>'+badgeH(c.status)+'</div>'+
        '<section class="osec"><h3>Request</h3><div class="kv"><div><span>Reference</span><b>'+c.ref+'</b></div><div><span>Type</span><b>'+c.type+'</b></div><div><span>Submitted</span><b>'+c.date+'</b></div><div><span>About</span><b>'+c.about+'</b></div></div></section>'+
        '<section class="osec"><h3>Progress</h3>'+steps(['Submitted','Review','Return / test','Closed'],c.stage-1)+'</section>'+
        '<section class="osec"><h3>Response from MiracleCoat</h3>'+(c.msg?'<p>'+c.msg+'</p>':tbc('확인 필요: 이 클레임의 메시지/상세는 영상에 보이지 않았습니다.'))+
        (c.ask?'<div class="ask"><span>'+c.ask+'</span><button class="dbtn sm" type="button" id="upl">Upload photo</button><input type="file" id="uplf" accept="image/*" hidden></div><div id="uplMsg"></div>':'')+'</section></section>':'');
      $('#cfl').addEventListener('click',function(e){ var b=e.target.closest('[data-f]'); if(!b) return; cf=b.getAttribute('data-f'); mine(); });
      $('#cqi').addEventListener('input',function(e){ cq=e.target.value.trim(); var pos=e.target.selectionStart; mine(); var i=$('#cqi'); i.focus(); try{ i.setSelectionRange(pos,pos); }catch(x){} });
      $('#tp').addEventListener('click',function(e){ var b=e.target.closest('[data-back]'); if(b){ e.preventDefault(); var t=$(b.getAttribute('data-back')); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); } });
      $('#tp tbody').addEventListener('click',function(e){ var r=e.target.closest('[data-id]'); if(r){ sel=r.getAttribute('data-id'); history.replaceState(null,'','#mine:'+sel); mine(); jumpTo('#cdet'); } });
      $('#tp tbody').addEventListener('keydown',function(e){ if(e.key==='Enter'){ var r=e.target.closest('[data-id]'); if(r){ sel=r.getAttribute('data-id'); mine(); jumpTo('#cdet'); } } });
      var up=$('#upl'); if(up){ up.addEventListener('click',function(){ $('#uplf').click(); }); $('#uplf').addEventListener('change',function(e){ var f=e.target.files[0]; if(f){ $('#uplMsg').innerHTML='<div class="notice">Photo selected: <b>'+esc(f.name)+'</b> — mock only, nothing was uploaded.</div>'; } }); }
    }

    function wclaim(){
      var NEWACC=D.profile!=='platinum', seed=NEWACC?'':'BMW M3'; if(arg){ var r0=D.regs.filter(function(r){return r.vin===arg;})[0]; if(r0) seed=r0.veh.replace(/^\d{4} /,''); }
      var s=NEWACC?{q:seed,pick:null,type:'Bubbling',panels:[],date:'',desc:'',photos:0}:{q:seed,pick:null,type:'Bubbling',panels:['Rear left door'],date:'2026-11-09',desc:'Bubbling along the lower edge of the driver door, about 6 inches long.',photos:3};
      var TYPES=['Cracking','Bubbling','Delamination','Peeling','Excessive yellowing','Other'], PAN=['Front left door','Rear left door','Front left fender','Hood'];
      $('#tp').innerHTML='<div class="cform"><div><section class="dcard cbox"><h2>1. Which car?</h2><div class="clr"><input class="dinp" id="cq" value="'+esc(seed)+'" aria-label="Search your registered cars" placeholder="Search VIN, customer, card code, model"><button type="button" id="cclr" aria-label="Clear">✕</button></div><div class="carpick" id="cars" role="radiogroup"></div></section>'+
        '<section class="dcard cbox"><h2>2. What happened?</h2><div class="dchips" id="wt">'+TYPES.map(function(t){return '<button class="dchip" type="button" data-v="'+t+'" aria-pressed="'+(t===s.type)+'">'+t+'</button>';}).join('')+'</div><h3>Panels affected</h3><div class="dchips" id="wp">'+PAN.map(function(p){return '<button class="dtog" type="button" data-v="'+p+'" aria-pressed="'+(s.panels.indexOf(p)>-1)+'"></button>';}).join('')+'</div>'+
        '<h3>Date noticed</h3><input class="dinp" id="wd" type="date" value="'+s.date+'" style="max-width:240px"><h3>Describe the issue</h3><textarea class="dtxt" id="wx" style="min-height:130px">'+esc(s.desc)+'</textarea></section>'+
        '<section class="dcard cbox"><h2>3. Photos</h2><div class="sub">At least 3: a wide shot of the car, the panel, and a close-up.</div><div class="photos" id="wph"></div></section></div>'+
        '<aside class="dcard aside"><h2>Before you submit</h2><h3>Covered</h3><p>Cracking, bubbling, delamination, peeling, excessive yellowing.</p><h3>Not covered</h3><p>Accidents, deep scratches, staining, discoloration, lifting, paint peel, and other user or installer errors. Miracle Vision: tunneling, scratches, hazing, distortion from wear.</p><button class="dbtn" type="button" id="wgo">Submit claim</button><div class="hint">We reply within [2 business days].</div></aside></div>';
      function pans(){ $$('#wp .dtog').forEach(function(b){ var v=b.getAttribute('data-v'), on=s.panels.indexOf(v)>-1; b.setAttribute('aria-pressed',on); b.textContent=(on?'✓ ':'+ ')+v; }); }
      function cars(){ var q=$('#cq').value.trim().toLowerCase(); var L=q?D.regs.filter(function(r){ return [r.veh,r.cust,r.vin,r.card||'',r.film].join(' ').toLowerCase().indexOf(q)>-1; }):D.regs;
        if(!s.pick||!L.some(function(r){return r.vin===s.pick;})) s.pick=L[0]?L[0].vin:null;
        $('#cars').innerHTML=L.length?L.map(function(r){ return '<label><input type="radio" name="car" value="'+r.vin+'"'+(r.vin===s.pick?' checked':'')+'><span><b>'+r.veh+' · …'+r.vin+' · '+r.cust+(r.card?' · card '+r.card:'')+'</b><small>'+r.film+(r.panels?' · '+r.panels:'')+' · installed '+r.inst+'</small></span></label>'; }).join(''):(D.regs.length?'<div class="dhelp">No registered car matches.</div>':'<div class="dhelp">You have no registered cars yet. <a class="dlink" href="'+PAGES.register+'">Register a warranty</a> first.</div>'); }
      function photos(){ var h=''; for(var i=1;i<=s.photos;i++) h+='<div class="dph" title="Mock photo">[Photo '+i+' ✓]</div>'; h+='<button type="button" class="add" id="wadd">+ Add</button><input type="file" id="wpf" accept="image/*" hidden>'; $('#wph').innerHTML=h; $('#wadd').addEventListener('click',function(){ $('#wpf').click(); }); $('#wpf').addEventListener('change',function(e){ if(e.target.files[0]){ s.photos=Math.min(8,s.photos+1); photos(); toast('Photo added (mock — not uploaded).'); } }); }
      cars(); pans(); photos();
      $('#cq').addEventListener('input',cars); $('#cclr').addEventListener('click',function(){ $('#cq').value=''; cars(); $('#cq').focus(); });
      $('#cars').addEventListener('change',function(e){ s.pick=e.target.value; });
      $('#wt').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; s.type=b.getAttribute('data-v'); $$('#wt .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); });
      $('#wp').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; var v=b.getAttribute('data-v'), i=s.panels.indexOf(v); if(i>-1) s.panels.splice(i,1); else s.panels.push(v); pans(); });
      $('#wgo').addEventListener('click',function(){ var d=$('#wx').value.trim(); var err=!s.pick?'Choose a car.':(!s.panels.length?'Pick at least one panel.':(!d?'Describe the issue.':(s.photos<3?'Add at least 3 photos.':''))); 
        if(err){ toast(err); return; } var r=D.regs.filter(function(x){return x.vin===s.pick;})[0];
        $('#tp').innerHTML='<div class="dcard rw-done"><div class="okmark" aria-hidden="true">✓</div><h2 style="font-size:28px;margin:0 0 6px">Claim submitted (mock)</h2><p style="color:var(--d-ink2)">'+esc(r.veh)+' · …'+esc(r.vin)+' · '+esc(s.type)+' · '+esc(s.panels.join(', '))+'<br>Nothing was sent — no server is connected.</p><p><button class="dbtn" type="button" id="bk">Back to My claims</button></p></div>'; $('#bk').addEventListener('click',function(){ setTab('mine'); }); });
    }

    function dclaim(){
      var recv=D.orders.filter(function(o){return o.status!=='Processing';});
      if(!recv.length){ $('#tp').innerHTML='<div class="dcard">'+empty('No received orders to report on','A film defect report is linked to an order you have received. Once you have a delivered order, you can report a roll here (within 60 days of receipt).',PAGES.shop,'Shop films')+'</div>'; return; }
      var pre=arg||'10593'; if(!recv.some(function(o){return o.id===pre;})) pre='10593';
      var s={ord:pre,when:'Before install (cap sheet / plotting)',type:'Lines',ft:6,notes:'',bar:{'10593':'MC-PH-2410-3317'},proof:{video:true,photos:true,barPhoto:false}};
      function rollOf(o){ var l=o.lines.filter(function(x){return prod(x.pid).len;})[0]; return l; }
      var T=['Lines','Dimples','Marks','Debris','Adhesive','Clarity'];
      $('#tp').innerHTML='<div class="cform"><div><section class="dcard cbox"><h2>1. Which roll?</h2><div class="g2" style="display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:0 18px"><label class="dfield"><span>Order</span><select class="dsel" id="dord">'+recv.map(function(o){ var l=rollOf(o); return '<option value="'+o.id+'"'+(o.id===s.ord?' selected':'')+'>#'+o.id+' · '+o.date.replace(', 2026','')+' · '+prod(l.pid).name+' × '+l.q+'</option>'; }).join('')+'</select></label>'+
        '<label class="dfield"><span>Roll barcode <i>*</i></span><input class="dinp" id="dbar" autocomplete="off"></label></div><div class="notice" id="dwin"></div></section>'+
        '<section class="dcard cbox"><h2>2. The defect</h2><h3 style="margin-top:0">When did you find it?</h3><div class="dchips" id="dw">'+['Before install (cap sheet / plotting)','After install'].map(function(t){return '<button class="dchip" type="button" data-v="'+t+'" aria-pressed="'+(t===s.when)+'">'+t+'</button>';}).join('')+'</div>'+
        '<h3>Type</h3><div class="dchips" id="dt2">'+T.map(function(t){return '<button class="dchip" type="button" data-v="'+t+'" aria-pressed="'+(t===s.type)+'">'+t+'</button>';}).join('')+'</div>'+
        '<label class="dfield" style="margin-top:18px"><span>Feet affected <i>*</i></span><input class="dinp" id="dft" type="number" min="1" step="1" value="6" style="max-width:240px"></label>'+
        '<label class="dfield"><span>Notes</span><textarea class="dtxt" id="dnt" placeholder="Where on the roll, what you see" style="min-height:130px"></textarea></label></section>'+
        '<section class="dcard cbox"><h2>3. Proof</h2><div class="sub">A video with voice-over helps us most.</div><div class="photos" style="grid-template-columns:repeat(3,1fr)"><div class="dph dk" style="aspect-ratio:1.9/1">[Video ✓ 0:42]</div><div class="dph" style="aspect-ratio:1.9/1">[Photos ✓ 4]</div><button type="button" class="add req" id="dbp" style="aspect-ratio:1.9/1;border-radius:6px;background:#fff;border:1px dashed #9d9d9b;cursor:pointer"><span id="dbpT" style="color:var(--d-ink2);font-size:13px">+ Inner roll barcode photo</span><span id="dbpR" style="display:block;color:#b3261e;font-size:12px">Required</span></button><input type="file" id="dbpf" accept="image/*" hidden></div></section></div>'+
        '<aside class="dcard aside"><h2>What happens next</h2><ol><li>Your rep reviews the photos and video.</li><li>We may send a prepaid label to return the section for testing.</li><li>Partial defects: credit for the affected feet. Full-roll defects: we check another roll from the same run, then replace.</li></ol><div class="credit"><span>Estimated credit</span><b id="dcr"></b><small id="dcn"></small></div><button class="dbtn" type="button" id="dgo">Send to my rep</button></aside></div>';
      function paint(){ var o=D.orders.filter(function(x){return x.id===s.ord;})[0], l=rollOf(o), p=prod(l.pid);
        $('#dbar').value=s.bar[s.ord]||'';
        if(o.received){ var rd=parseD(o.received), end=new Date(rd.getTime()+60*86400000), left=Math.round((end-D.TODAY)/86400000); $('#dwin').innerHTML='Received '+o.received.replace(', 2026','')+' · <b>'+left+' days</b> left to report (until '+fmtD(end)+')'; }
        else $('#dwin').textContent='The received date for this order is not available, so the 60-day window can’t be calculated.';
        var ft=Math.max(0,+$('#dft').value||0), per=p.price/p.len; $('#dcr').textContent=money(ft*per,1).replace(/\.(\d)$/,'.$10').replace(/^\$(\d+)\.(\d{2})0$/,'$$$1.$2');
        $('#dcn').textContent=ft+' ft × '+money(per,1).replace(/(\.\d)$/,'$10').replace(/^\$(\d+\.\d{2})0$/,'$$$1')+'/ft (roll '+money(p.price)+' ÷ '+p.len+' ft) · final amount after review'; }
      function fmt2(n){ return '$'+n.toFixed(2); }
      function credit(){ var o=D.orders.filter(function(x){return x.id===s.ord;})[0], p=prod(rollOf(o).pid), ft=Math.max(0,+$('#dft').value||0), per=p.price/p.len;
        $('#dcr').textContent=fmt2(ft*per); $('#dcn').textContent=ft+' ft × '+fmt2(Math.round(per*100)/100)+'/ft (roll '+money(p.price)+' ÷ '+p.len+' ft) · final amount after review'; }
      paint(); credit();
      $('#dord').addEventListener('change',function(e){ s.ord=e.target.value; paint(); credit(); });
      $('#dbar').addEventListener('input',function(e){ s.bar[s.ord]=e.target.value; });
      $('#dft').addEventListener('input',credit);
      $('#dw').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; s.when=b.getAttribute('data-v'); $$('#dw .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); });
      $('#dt2').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; s.type=b.getAttribute('data-v'); $$('#dt2 .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); });
      $('#dbp').addEventListener('click',function(){ $('#dbpf').click(); });
      $('#dbpf').addEventListener('change',function(e){ var f=e.target.files[0]; if(f){ s.proof.barPhoto=true; $('#dbpT').textContent='✓ '+f.name; $('#dbpR').textContent='Added (mock — not uploaded)'; $('#dbpR').style.color='var(--d-teal-t)'; } });
      $('#dgo').addEventListener('click',function(){ var bar=(s.bar[s.ord]||'').trim(), ft=+$('#dft').value;
        if(!bar){ toast('Roll barcode is required.'); $('#dbar').focus(); return; } if(!(ft>0)){ toast('Enter the feet affected.'); $('#dft').focus(); return; } if(!s.proof.barPhoto){ toast('Inner roll barcode photo is required.'); $('#dbp').focus(); return; }
        $('#tp').innerHTML='<div class="dcard rw-done"><div class="okmark" aria-hidden="true">✓</div><h2 style="font-size:28px;margin:0 0 6px">Sent to your rep (mock)</h2><p style="color:var(--d-ink2)">Order #'+esc(s.ord)+' · '+esc(s.type)+' · '+ft+' ft<br>Nothing was sent — no server is connected.</p><p><button class="dbtn" type="button" id="bk">Back to My claims</button></p></div>'; $('#bk').addEventListener('click',function(){ setTab('mine'); }); });
    }
    draw();
  }

  /* ───── MARKETING ───── */
  function marketing(){
    var cats=['All','Documents','Brochure','Product info','ColorShield'], f=(location.hash||'').slice(1), st={c:'All'};
    var HM={all:'All',documents:'Documents',brochure:'Brochure',product:'Product info',colorshield:'ColorShield',print:'Brochure'}; if(HM[f]) st.c=HM[f];   /* print: 예전 링크 호환 */
    var INTRO={All:'',Documents:'Manuals and legal documents you can open or save as PDF.',Brochure:'Print-ready brochure spreads for your counter and customer meetings.',
      'Product info':'Explain the film: structure, thickness packages, protection and test results.','ColorShield':'ColorShield posters and social posts you can use on your own channels.'};
    $('#app').innerHTML='<div class="dhead"><div><div class="deyebrow">MARKETING</div><h1 class="dh1">Marketing materials</h1><p class="mk-p">Use these on your website, social media, and in print. Follow the brand guidelines.<br>Tag @MiracleCoat on your installs and we’ll help promote your shop.</p></div></div>'+
      '<div class="dchips" id="mc" role="group" aria-label="Material type">'+cats.map(function(c){ var n=c==='All'?D.marketing.length:D.marketing.filter(function(x){return x.k===c;}).length; return '<button class="dchip" type="button" data-c="'+c+'" aria-pressed="'+(c===st.c)+'">'+c+' <span class="mk-n">'+n+'</span></button>'; }).join('')+'</div><p class="mk-sub" id="mkSub"></p><div class="mgrid" id="mg"></div>'+
      '<div class="feat"><div><div class="k">GET FEATURED</div><b>Post your install and tag @MiracleCoat. Selected shops get pro-quality posts and Reels on our page.</b></div><a class="dbtn brand" href="'+D.instagram+'" target="_blank" rel="noopener">Open Instagram ↗</a></div>'+
      '<div class="mk-lb" id="lb" hidden role="dialog" aria-modal="true" aria-label="Preview"><div class="mk-lbc"><button type="button" class="mk-x" id="lbx" aria-label="Close preview">×</button><img id="lbi" alt=""><div class="mk-lbf"><b id="lbt"></b><a class="dbtn brand sm" id="lbd" href="#" download>Download</a></div></div></div>';
    function fileName(x){ return x.file.split('/').pop(); }
    function draw(){ $('#mkSub').textContent=INTRO[st.c]||'All materials, grouped by type. Preview an image or download the original file.';
      $('#mg').innerHTML=D.marketing.map(function(x,i){ return (st.c==='All'||x.k===st.c)?'<article class="mcard" data-i="'+i+'"><button type="button" class="mk-th" data-v="'+i+'" aria-label="'+(x.type==='PDF'?'Open PDF: ':'Preview: ')+esc(x.n)+'"><img src="'+x.thumb+'" alt="'+esc(x.alt)+'" loading="lazy" decoding="async"></button><div class="k">'+esc(x.k)+'</div><b>'+esc(x.n)+'</b><small>'+esc(x.s)+'</small><div class="mk-meta">'+x.type+' · '+esc(x.meta)+'</div><div class="mk-act"><button type="button" class="dbtn line sm" data-v="'+i+'">'+(x.type==='PDF'?'Open PDF':'Preview')+'</button><a class="dbtn sm" href="'+x.file+'" download="'+fileName(x)+'">Download</a></div></article>':''; }).join(''); }
    draw();
    function setCat(c){ st.c=c; $$('#mc .dchip').forEach(function(x){x.setAttribute('aria-pressed',x.getAttribute('data-c')===c);}); draw(); }
    window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1); if(HM[h]) setCat(HM[h]); });
    $('#mc').addEventListener('click',function(e){ var b=e.target.closest('[data-c]'); if(b) setCat(b.getAttribute('data-c')); });
    var lb=$('#lb'), last=null;
    function closeLb(){ lb.hidden=true; $('#lbi').removeAttribute('src'); if(last) last.focus(); }
    $('#mg').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; var x=D.marketing[+b.getAttribute('data-v')];
      if(x.type==='PDF'){ window.open(x.file,'_blank','noopener'); return; }
      last=b; $('#lbi').src=x.file; $('#lbi').alt=x.alt; $('#lbt').textContent=x.n; var d=$('#lbd'); d.href=x.file; d.setAttribute('download',fileName(x)); lb.hidden=false; $('#lbx').focus(); });
    $('#lbx').addEventListener('click',closeLb); lb.addEventListener('click',function(e){ if(e.target===lb) closeLb(); });
    document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&!lb.hidden) closeLb(); });
  }

  /* ───── ACCOUNT ───── */
  function account(){
    var panels=[['profile','Shop profile'],['map','Installer map listing'],['login','Login & security'],['ship','Shipping addresses']], cur=(location.hash||'').slice(1); if(!panels.some(function(p){return p[0]===cur;})) cur='map';
    var L=D.profile==='platinum'?{show:true,name:'[Shop name]',phone:'(512) 555-0142',web:'',addr:'1200 Main St, Austin, TX 78701',films:['Miracle Clear 8mil','Miracle Clear Satin','Miracle Phantom','Miracle ColorShield']}:{show:false,name:'',phone:'',web:'',addr:'',films:[]};
    var FILMS=['Miracle Clear 8mil','Miracle Clear Satin','Miracle Phantom','Miracle ColorShield','Miracle Vision','Miracle Eternal'];
    $('#app').innerHTML='<h1 class="dh1" style="margin-bottom:24px">My account</h1>'+tcard(true)+tladder()+'<div class="acct"><nav class="snav" id="snav" aria-label="Account sections">'+panels.map(function(p){return '<button type="button" data-p="'+p[0]+'" aria-current="'+(p[0]===cur)+'">'+p[1]+'</button>';}).join('')+'</nav><div id="ap"></div></div>';
    if(location.hash==='#tiers'){ var td=$('#tiers'); if(td){ td.open=true; setTimeout(function(){ td.scrollIntoView(); },60); } cur='map'; }
    function sec(cur){ var P=$('#ap'); P.removeAttribute('style'); P.onclick=null; P.onclick=null;
      if(cur==='profile'){ var pf=lsGet(K_PRF,{biz:D.profile==='platinum'?D.user.shop:'',contact:D.user.name||'',phone:'',addr:D.profile==='platinum'?{country:'US',name:D.user.shop,line1:'1200 Main St',city:'Austin',region:'TX',postal:'78701',phone:'(512) 555-0142'}:{}});
        P.innerHTML='<section class="dcard lst"><h2>Shop profile</h2><p>Business details used for orders and invoices. We collect only what is needed to ship and invoice.</p>'+fld('pf-biz','Business name',pf.biz,'maxlength="120"')+fld('pf-ct','Contact name',pf.contact,'maxlength="80" autocomplete="name"')+'<h3 class="h3s">Business address</h3>'+addrForm('p',pf.addr)+'<div class="save"><button class="dbtn" type="button" id="pfs">Save profile</button></div><small>Test mode: saved in this browser only. Sign-in email changes, resale/tax-exempt documents and verification need the server and policy decisions (TBC).</small></section>';
        $('#pfs').addEventListener('click',function(){ var ok=checkAddr('p'), b=$('#pf-biz'), e=$('#pf-biz-e'); b.removeAttribute('aria-invalid'); e.textContent=''; if(!b.value.trim()){ b.setAttribute('aria-invalid','true'); e.textContent='Enter a business name.'; ok=false; } if(!ok) return; lsSet(K_PRF,{biz:b.value.trim(),contact:$('#pf-ct').value.trim(),addr:readAddr('p')}); toast('Profile saved in this browser (test mode).'); }); return; }
      if(cur==='login'){ P.innerHTML='<section class="dcard lst"><h2>Login &amp; security</h2><p>Sign-in and security settings.</p><div class="sec"><div><b>Password</b><small>Changing a password needs the server (verify current password, hash and store the new one). Not available in this mockup.</small></div><button class="dbtn line sm" type="button" disabled>Change password</button></div><div class="sec"><div><b>Email verification</b><small>Requires a server-sent verification link (TBC).</small></div><span class="dbadge gray">Not connected</span></div><div class="sec"><div><b>Two-step verification</b><small>Planned. Not part of this mockup.</small></div><span class="dbadge gray">Planned</span></div><div class="sec"><div><b>This session</b><small>Signed out automatically after 30 minutes of inactivity. This is a browser-side demo session, not real authentication.</small></div><button class="dbtn line sm" type="button" id="lo">Log out</button></div>'+tbc('확인 필요: 실제 비밀번호 변경·이메일 인증·2단계 인증·로그인 기록은 서버 구현 범위입니다(BACKEND_API_SPEC / SECURITY_CHECKLIST 참고). 이 화면은 동작하는 것처럼 꾸미지 않았습니다.')+'</section>';
        $('#lo').addEventListener('click',function(){ if(G.logout) G.logout(); }); return; }
      var bk=addrBook(); function save(b){ lsSet(K_ADR,b); sec('ship'); }
      P.innerHTML='<section class="dcard lst"><h2>Shipping addresses</h2><p>Where your orders ship. Pick one at checkout.</p>'+(bk.length?'<ul class="abk">'+bk.map(function(a,i){ return '<li><div><b>'+esc(a.label||a.name)+(a.def?' <span class="dbadge green">Default</span>':'')+'</b><br><small>'+fmtAddr(a)+'</small></div><div>'+(a.def?'':'<button class="dbtn line sm" type="button" data-d="'+i+'">Make default</button> ')+'<button class="dbtn line sm" type="button" data-x="'+i+'" aria-label="Remove address">Remove</button></div></li>'; }).join('')+'</ul>':'<div class="es"><b>No saved addresses</b><p>Add one below, or enter an address at checkout.</p></div>')+'<h3 class="h3s">Add an address</h3>'+fld('a-label','Label (e.g. Shop, Warehouse)','','maxlength="40"')+addrForm('a',{})+'<div class="save"><button class="dbtn" type="button" id="aad">Save address</button></div><small>Test mode: saved in this browser only.</small></section>';
      $('#aad').addEventListener('click',function(){ if(!checkAddr('a')) return; var a=readAddr('a'); a.id='a'+Date.now(); a.label=$('#a-label').value.trim()||a.name; a.def=!bk.length; bk.push(a); save(bk); toast('Address saved (test mode).'); });
      P.onclick=function(e){ var d=e.target.closest('[data-d]'), x=e.target.closest('[data-x]'); if(d){ bk.forEach(function(a,i){ a.def=i===+d.getAttribute('data-d'); }); save(bk); } else if(x){ bk.splice(+x.getAttribute('data-x'),1); if(bk.length&&!bk.some(function(a){return a.def;})) bk[0].def=true; save(bk); } }; }
    function draw(){
      if(cur!=='map'){ sec(cur); return; }
      $('#ap').style.display='grid'; $('#ap').style.gridTemplateColumns='minmax(0,1.1fr) minmax(0,.9fr)'; $('#ap').style.gap='28px';
      $('#ap').innerHTML='<section class="dcard lst"><div class="top"><h2>Installer map listing</h2><button type="button" class="onmap" id="onm" aria-pressed="'+L.show+'"><i></i>'+(L.show?'Shown on map':'Hidden from map')+'</button></div><p>This is what car owners see on Our Network and Find Installer. Keep it up to date so they can reach you.</p>'+
        '<label class="dfield"><span>Name shown on map</span><input class="dinp" id="an" value="'+esc(L.name)+'"></label><label class="dfield"><span>Public phone</span><input class="dinp" id="ap1" value="'+esc(L.phone)+'" inputmode="tel"></label>'+
        '<label class="dfield"><span>Website or Instagram</span><input class="dinp" id="aw" placeholder="@yourshop" value="'+esc(L.web)+'"></label><label class="dfield"><span>Shop address</span><input class="dinp" id="aa" value="'+esc(L.addr)+'"></label>'+
        '<div class="dfield"><span>Films you install</span><div class="dchips" id="af">'+FILMS.map(function(f){var on=L.films.indexOf(f)>-1;return '<button type="button" class="dtog" data-v="'+f+'" aria-pressed="'+on+'">'+(on?'✓ ':'+ ')+f+'</button>';}).join('')+'</div></div>'+
        '<div class="dfield"><span>Shop photo</span><div class="dph drop" id="adrop" role="button" tabindex="0">[Drop a photo · JPG or PNG]</div><input type="file" id="apf" accept="image/jpeg,image/png" hidden></div><div class="save"><button class="dbtn" type="button" id="asv">Save listing</button></div></section>'+
        '<aside class="prev"><div class="k">LIVE PREVIEW</div><div class="prev-c"><div class="dph" id="apm">[Map · your pin]</div><div class="b"><h3 id="pn"></h3><p id="pa"></p><p id="pf"></p><div class="a"><a class="dbtn sm" id="pc" href="#">Call shop</a><a class="dbtn line sm" id="pd" target="_blank" rel="noopener" href="#">Directions</a></div></div></div><small id="pv"></small>'+tbc('확인 필요: 지도는 영상의 “[Map · your pin]” 플레이스홀더입니다(실제 지도/위치 서비스 미연결).')+'</aside>';
      pv();
      $('#onm').addEventListener('click',function(){ L.show=!L.show; var b=$('#onm'); b.setAttribute('aria-pressed',L.show); b.lastChild.textContent=L.show?'Shown on map':'Hidden from map'; pv(); });
      ['an','ap1','aw','aa'].forEach(function(id){ $('#'+id).addEventListener('input',function(){ L.name=$('#an').value; L.phone=$('#ap1').value; L.web=$('#aw').value; L.addr=$('#aa').value; pv(); }); });
      $('#af').addEventListener('click',function(e){ var b=e.target.closest('[data-v]'); if(!b) return; var v=b.getAttribute('data-v'), i=L.films.indexOf(v); if(i>-1) L.films.splice(i,1); else L.films.push(v); b.setAttribute('aria-pressed',i<0); b.textContent=(i<0?'✓ ':'+ ')+v; pv(); });
      $('#adrop').addEventListener('click',function(){ $('#apf').click(); }); $('#adrop').addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); $('#apf').click(); } });
      $('#apf').addEventListener('change',function(e){ var f=e.target.files[0]; if(f){ $('#adrop').textContent='Selected: '+f.name+' (mock — not uploaded)'; } });
      $('#asv').addEventListener('click',function(){ toast('Mock: listing is not saved to a server.'); });
    }
    function pv(){ $('#pn').textContent=L.name||'Shop name'; $('#pa').textContent=L.addr; $('#pf').textContent=L.films.join(' · ')||'—'; var m=L.addr.match(/,\s*([^,]+),\s*([A-Z]{2})\b/); $('#pv').textContent=L.show?'Visible to car owners searching near '+(m?m[1]+', '+m[2]:'your area')+'.':'Hidden — car owners won’t see this shop on the map.'; $('#pc').href='tel:'+L.phone.replace(/[^\d+]/g,''); $('#pd').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(L.addr); $('.prev-c').style.opacity=L.show?'1':'.5'; }
    draw();
    $('#snav').addEventListener('click',function(e){ var b=e.target.closest('[data-p]'); if(!b) return; cur=b.getAttribute('data-p'); history.replaceState(null,'','#'+cur); $$('#snav button').forEach(function(x){x.setAttribute('aria-current',x===b);}); $('#ap').removeAttribute('style'); draw(); });
    window.addEventListener('hashchange',function(){ var h=(location.hash||'').slice(1); if(panels.some(function(p){return p[0]===h;})){ cur=h; $$('#snav button').forEach(function(x){x.setAttribute('aria-current',x.getAttribute('data-p')===cur);}); $('#ap').removeAttribute('style'); draw(); } });
  }

  /* ───── ADMIN ───── */
  function admin(){
    if(G.forbidden){ $('#app').innerHTML='<div class="dcard forbid"><div class="code">403</div><h1 class="dh1" style="font-size:28px">Admin only</h1><p style="color:var(--d-ink2)">This page is for MiracleCoat administrators. Your dealer account can’t open it.</p><a class="dbtn" href="'+PAGES.home+'">Back to dealer home</a></div>'; return; }
    var st={f:'All',sel:'W-1187'}, fl=['All','In review','Info needed','Return label sent'];
    $('#app').innerHTML='<div class="deyebrow">ADMIN</div><h1 class="dh1">Claims review</h1><div class="dchips" id="af" style="margin:22px 0">'+fl.map(function(c){return '<button class="dchip" type="button" data-c="'+c+'" aria-pressed="'+(c==='All')+'">'+c+'</button>';}).join('')+'</div>'+
      '<div class="adm-grid"><div class="dcard dtwrap"><table class="dtable"><thead><tr><th>Ref</th><th>Shop</th><th>Age</th></tr></thead><tbody id="ab"></tbody></table></div><aside class="dcard dpanel" id="ad" aria-live="polite"></aside></div>'+
      tbc('확인 필요: 관리자 화면은 영상 오른쪽이 잘려 보여 REF/SHOP/AGE 열과 필터 일부(“Return label s…” 이후)만 확인됐습니다. 나머지 열·필터·상세/처리 기능은 임의로 만들지 않았습니다. 관리자 상단 바 구성(메뉴·사용자 영역)도 확인이 필요합니다. 이 화면은 목업이며 실제 접근 제한은 서버가 관리자 권한을 검증해야 합니다.');
    function draw(){ var L=D.adminClaims.filter(function(x){return st.f==='All'||x.status===st.f;}); if(L.length&&!L.some(function(x){return x.ref===st.sel;})) st.sel=L[0].ref;
      $('#ab').innerHTML=L.length?L.map(function(x){ return '<tr data-row data-id="'+x.ref+'" aria-selected="'+(x.ref===st.sel)+'" tabindex="0"><td><b>'+x.ref+'</b><small>'+x.type+'</small></td><td>'+x.shop+'<small>'+x.tier+'</small></td><td>'+x.age+'</td></tr>'; }).join(''):'<tr><td colspan="3" style="text-align:center;padding:30px;color:#6b6b68">No claims.</td></tr>';
      var x=D.adminClaims.filter(function(y){return y.ref===st.sel;})[0];
      $('#ad').innerHTML=(x&&L.length)?'<div class="top"><div><div class="k">'+x.type+' · '+x.age+' old</div><h2>'+x.ref+'</h2></div>'+(x.status?badgeH(x.status):'')+'</div><div class="kv"><div><span>Shop</span><b>'+x.shop+'</b></div><div><span>Tier</span><b>'+x.tier+'</b></div></div><p style="color:var(--d-mute)">Review actions are not shown in the reference (TBC).</p>':'<div class="k">Select a claim.</div>'; }
    draw();
    $('#af').addEventListener('click',function(e){ var b=e.target.closest('[data-c]'); if(!b) return; st.f=b.getAttribute('data-c'); $$('#af .dchip').forEach(function(x){x.setAttribute('aria-pressed',x===b);}); draw(); });
    function pick(e){ var r=e.target.closest('[data-id]'); if(r){ st.sel=r.getAttribute('data-id'); draw(); } }
    $('#ab').addEventListener('click',pick); $('#ab').addEventListener('keydown',function(e){ if(e.key==='Enter') pick(e); });
  }

  /* ───── init ───── */
  function init(){
    shell();
    /* V322: 모바일 표 재배치용 라벨(thead 문구를 각 셀 data-label 로 복사) */
    var lblT=0; function labelTables(){ lblT=0; $$('table.dtable').forEach(function(t){ var hs=[].map.call(t.querySelectorAll('thead th'),function(h){ return h.textContent.trim(); }); [].forEach.call(t.querySelectorAll('tbody tr'),function(tr){ [].forEach.call(tr.children,function(td,i){ if(hs[i]&&td.getAttribute('data-label')!==hs[i]) td.setAttribute('data-label',hs[i]); }); }); }); }
    labelTables(); new MutationObserver(function(){ if(!lblT) lblT=requestAnimationFrame(labelTables); }).observe($('#app'),{childList:true,subtree:true});
    var R={checkout:checkout,home:home,shop:shop,product:product,'product-info':productInfo,cart:cart,orders:orders,warranty:warranty,register:register,claims:claims,marketing:marketing,account:account,admin:admin};
    if(R[page]) R[page]();
    badge();
    $$('main [data-href]').forEach(function(){});
  }
  if(W.readyState==='loading') W.addEventListener('DOMContentLoaded',init); else init();
})();
