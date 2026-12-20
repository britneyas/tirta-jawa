/* TirtaJawa v2 interactions: carousels, the underwater hero, scroll-linked water effects. */
(function(){
  var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nf=function(v,d){return Number(v).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d})};
  var slug=function(s){return s.toLowerCase().replace(/\./g,'').replace(/[^a-z0-9]+/g,'-')};
  var IC={prev:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>',
          next:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>'};

  /* ---------- spotlight: ten regions as glasses of water ---------- */
  var st=document.getElementById('spottrack');
  if(st&&typeof ROWS!=='undefined'&&typeof PROVS!=='undefined'){
    var rows=ROWS.map(function(r){return {n:r[0],p:PROVS[r[1]],y:r[4],t:r[5],pc:r[4]/r[5]*100}}).sort(function(a,b){return b.pc-a.pc}).slice(0,10);
    var max=rows[0].pc;
    st.innerHTML=rows.map(function(r,i){
      return '<a class="glc" href="#wilayah-'+slug(r.n)+'"><div class="glass" aria-hidden="true"><i data-h="'+(r.pc/max*92).toFixed(1)+'" style="height:0"></i></div>'+
        '<div><span class="rk">#'+(i+1)+'</span><span class="pc">'+nf(r.pc,1)+'%</span><b>'+r.n+'</b><small>'+r.p+'</small><p>'+r.y+' dari '+r.t+' desa melaporkan</p></div></a>'}).join('');
  }

  /* ---------- carousels ---------- */
  document.querySelectorAll('.car').forEach(function(car){
    var tr=car.querySelector('.car-track');if(!tr)return;
    var items=[].slice.call(tr.children);if(!items.length)return;
    car.setAttribute('role','region');car.setAttribute('aria-roledescription','carousel');
    if(car.dataset.label)car.setAttribute('aria-label',car.dataset.label);
    tr.setAttribute('tabindex','0');
    items.forEach(function(it,i){it.setAttribute('role','group');it.setAttribute('aria-roledescription','slide');it.setAttribute('aria-label',(i+1)+' dari '+items.length)});
    var nav=document.createElement('div');nav.className='car-nav';
    nav.innerHTML='<div class="car-dots"></div><button type="button" class="car-btn" data-d="-1" aria-label="Sebelumnya">'+IC.prev+'</button><button type="button" class="car-btn" data-d="1" aria-label="Berikutnya">'+IC.next+'</button>';
    car.appendChild(nav);
    var dots=nav.querySelector('.car-dots');
    dots.innerHTML=items.map(function(_,i){return '<button type="button" aria-label="Ke slide '+(i+1)+'"></button>'}).join('');
    var db=[].slice.call(dots.children),pb=nav.querySelector('[data-d="-1"]'),xb=nav.querySelector('[data-d="1"]');
    var step=function(){return items.length>1?items[1].offsetLeft-items[0].offsetLeft:tr.clientWidth};
    var go=function(i){tr.scrollTo({left:Math.max(0,i)*step(),behavior:RM?'auto':'smooth'})};
    var cur=function(){return Math.round(tr.scrollLeft/Math.max(1,step()))};
    var upd=function(){var c=cur(),end=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4,vis=Math.max(1,Math.round(tr.clientWidth/Math.max(1,step())));
      db.forEach(function(b,i){var on=i>=c&&i<c+vis;b.setAttribute('aria-current',on?'true':'false')});
      pb.disabled=tr.scrollLeft<=2;xb.disabled=end;
      dots.style.display=vis>=items.length?'none':'';nav.style.display=vis>=items.length?'none':''};
    nav.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
      if(b.dataset.d)go(cur()+ +b.dataset.d);else go(db.indexOf(b))});
    var raf;tr.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(upd)},{passive:true});
    window.addEventListener('resize',upd);
    window.addEventListener('hashchange',function(){setTimeout(upd,80)}); // views shown/hidden
    upd();
  });

  /* ---------- bubbles at random places, sizes and speeds ---------- */
  function bubbles(host,n){if(!host)return;var h='';for(var i=0;i<n;i++){var sz=Math.random()<.75?4+Math.random()*9:12+Math.random()*12,t=9+Math.random()*14;
    h+='<span class="bubx" style="left:'+(Math.random()*100).toFixed(1)+'%;--s:'+sz.toFixed(1)+'px;--t:'+t.toFixed(1)+'s;--d:-'+(Math.random()*t).toFixed(1)+'s;--w:'+((Math.random()*2-1)*40).toFixed(0)+'px;--a:'+(.25+Math.random()*.5).toFixed(2)+'"></span>'}
    host.insertAdjacentHTML('beforeend',h)}
  bubbles(document.querySelector('.urg-bub'),22);
  /* ---------- underwater hero: drifting litter and bubbles ---------- */
  var junk=document.getElementById('junk'),sea=document.getElementById('sea');
  if(junk){
    var S='fill="none" stroke="rgba(231,244,245,.62)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
    var shapes=[
      '<svg width="34" height="74" viewBox="0 0 34 74" '+S+'><path d="M12 2h10v8l6 10v48a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V20l6-10z"/><path d="M6 34h22M6 50h22"/></svg>', /* bottle */
      '<svg width="78" height="66" viewBox="0 0 78 66" '+S+'><path d="M14 10c6 4 10 4 14 0M50 10c6 4 10 4 14 0"/><path d="M10 14h58l-4 44c-1 5-5 6-10 6H24c-5 0-9-1-10-6z" fill="rgba(231,244,245,.07)"/></svg>', /* bag */
      '<svg width="32" height="48" viewBox="0 0 32 48" '+S+'><rect x="4" y="4" width="24" height="40" rx="5"/><path d="M4 12h24M4 36h24"/></svg>', /* can */
      '<svg width="64" height="28" viewBox="0 0 64 28" '+S+'><path d="M4 6l8 4 8-6 10 8 10-6 10 6 10-4-4 16-10-2-10 6-10-6-10 4-8-6z" fill="rgba(231,244,245,.06)"/></svg>', /* wrapper */
      '<svg width="60" height="30" viewBox="0 0 60 30" '+S+'><path d="M4 15c10-12 30-12 42 0-12 12-32 12-42 0z"/><path d="M46 15l10-8v16z"/><circle cx="16" cy="13" r="1.5"/></svg>' /* fish */
    ];
    var R=function(a,b){return a+Math.random()*(b-a)};
    var spots=[0,1,2,3,4,0,1,2].map(function(k,i){return [R(56,95),R(6,90),k,+R(.2,.85).toFixed(2),Math.round(R(8,16))]});
    junk.innerHTML=spots.map(function(p){return '<span data-k="'+p[3]+'" style="left:'+p[0]+'%;top:'+p[1]+'%;opacity:'+(.45+p[3]*.5).toFixed(2)+'"><span style="display:block;--t:'+p[4]+'s;--r0:'+(-8-p[4])+'deg;--r1:'+(6+p[4])+'deg">'+shapes[p[2]].replace('<svg','<svg style="animation-duration:'+p[4]+'s"')+'</span></span>'}).join('')+
      '';
    bubbles(junk,18);
  }

  /* ---------- scroll-linked effects ---------- */
  var top=document.querySelector('.top'),band=document.getElementById('storyband'),ctx=document.querySelectorAll('.lb-ctx');
  var drops=junk?[].slice.call(junk.querySelectorAll('[data-k]')):[];
  var ticking=false;
  function frame(){
    ticking=false;
    var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
    if(top)top.style.setProperty('--sp',h>0?(y/h).toFixed(4):0);
    if(!RM&&sea&&sea.offsetParent){var sh=sea.offsetHeight;if(y<sh+200)drops.forEach(function(d){d.style.transform='translate3d(0,'+(-y*d.dataset.k*.6).toFixed(1)+'px,0)'})}
    if(band&&band.offsetParent){var r=band.getBoundingClientRect();var p=Math.min(1,Math.max(0,(innerHeight-r.top)/(r.height+innerHeight)));band.style.setProperty('--d',p.toFixed(3))}
    ctx.forEach(function(c){if(!c.offsetParent)return;var r=c.getBoundingClientRect();var p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));c.style.setProperty('--p',p.toFixed(3))});
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(frame)}},{passive:true});
  addEventListener('hashchange',function(){setTimeout(frame,60)});
  frame();

  /* ---------- glasses fill when they come into view; content surfaces on scroll ---------- */
  if('IntersectionObserver' in window){
    var gio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('.glass i').forEach(function(i){i.style.height=i.dataset.h+'%'});gio.unobserve(e.target)}})},{threshold:.3});
    if(st)gio.observe(st);
    var ug=document.querySelector('.urg-cmp');
    if(ug){var uio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('em[data-w]').forEach(function(m){m.style.width=m.dataset.w+'%'});uio.unobserve(e.target)}})},{threshold:.4});uio.observe(ug)}
    if(!RM){
      var sel='.urg-g>div,.urg-top>*,.lb-sec,.lb-lead,.lb-ctx li,.lb-u>*,.lb-gap>div,.lb-appr>*,.lb-hyp>*,.lb-facts,.open>*,.why>*,.why-h,.spot-head,.edu-lead,.steps4,.cmp3,#lb-manfaat+.g3>*';
      var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
      document.querySelectorAll(sel).forEach(function(el){el.classList.add('rv');io.observe(el)});
    }
  }else{if(st)st.querySelectorAll('.glass i').forEach(function(i){i.style.height=i.dataset.h+'%'});document.querySelectorAll('.urg-cmp em[data-w]').forEach(function(m){m.style.width=m.dataset.w+'%'})}

  /* in-page links on the background page scroll instead of changing the view */
  document.addEventListener('click',function(e){var a=e.target.closest('.lb-toc a');if(!a)return;var t=document.getElementById(a.getAttribute('href').slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})}});
})();

/* ---------- the polluted seabed: a field of litter seen from underwater ---------- */
(function(){
  var svg=document.getElementById('sbsvg');if(!svg)return;
  var seed=20251;function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  function pick(a){return a[Math.floor(rnd()*a.length)]}
  var W=1440,H=400,HZ=205,o=[];
  o.push('<defs><linearGradient id="sw0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A9BA2"/><stop offset=".3" stop-color="#1E7479"/><stop offset=".55" stop-color="#175A5A"/><stop offset="1" stop-color="#1B3B35"/></linearGradient>'+
    '<linearGradient id="sw1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4B5A4C"/><stop offset="1" stop-color="#2A2F27"/></linearGradient>'+
    '<linearGradient id="sw2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E6E72" stop-opacity="0"/><stop offset=".3" stop-color="#1E6E72" stop-opacity=".9"/><stop offset=".6" stop-color="#1E6E72" stop-opacity=".35"/><stop offset="1" stop-color="#1E6E72" stop-opacity="0"/></linearGradient>'+
    '<linearGradient id="sw3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>');
  /* water body with a soft top edge */
  o.push('<path d="M0 40 C 240 4 480 4 720 40 S 1200 76 1440 40 V400 H0Z" fill="url(#sw0)"/>');
  /* the surface seen from below: rippling light */
  var rip='';for(var i=0;i<9;i++){var y=56+i*9,a=(.22-i*.02).toFixed(2),d='M0 '+y;for(var x=0;x<=1440;x+=60){d+=' Q '+(x+30)+' '+(y+(rnd()*10-5)).toFixed(1)+' '+(x+60)+' '+y}rip+='<path d="'+d+'" fill="none" stroke="#DFF6F7" stroke-opacity="'+a+'" stroke-width="'+(1.6-i*.12).toFixed(2)+'"/>'}
  o.push('<g class="sb-rip">'+rip+'</g>');
  /* light rays */
  o.push('<g fill="url(#sw3)"><path d="M150 50 L220 50 L330 400 L120 400Z"/><path d="M560 44 L610 44 L700 400 L520 400Z"/><path d="M930 52 L990 52 L1100 400 L900 400Z"/><path d="M1260 48 L1300 48 L1380 400 L1220 400Z"/></g>');
  /* drifting pieces in the water column */
  var mid='';for(var i=0;i<14;i++){var x=rnd()*W,y=95+rnd()*95,r=(rnd()*40-20).toFixed(0);mid+='<g transform="translate('+x.toFixed(0)+' '+y.toFixed(0)+') rotate('+r+')" opacity="'+(.35+rnd()*.35).toFixed(2)+'">'+(rnd()<.5?'<path d="M0 0 c8 -6 20 -4 24 4 c3 8 -4 16 -12 16 c-8 0 -14 -12 -12 -20z" fill="#E6F3F4" fill-opacity=".35"/>':'<rect x="0" y="0" width="'+(8+rnd()*10).toFixed(0)+'" height="'+(3+rnd()*4).toFixed(0)+'" rx="1.5" fill="#E6F3F4" fill-opacity=".5"/>')+'</g>'}
  o.push(mid);
  /* seabed */
  o.push('<path d="M0 '+HZ+' C 300 192 600 214 900 200 S 1300 196 1440 206 V400 H0Z" fill="url(#sw1)"/>');
  /* litter, far to near */
  var items=[];for(var i=0;i<330;i++){var t=Math.pow(rnd(),.8),y=HZ+4+t*(H-HZ),x=rnd()*W;items.push([x,y])}
  items.sort(function(a,b){return a[1]-b[1]});
  var WH=['#E4EAE6','#D3DCD8','#C9D3CF','#EEF1EC','#B9C6C1'],CAP=['#E0782F','#E9B53C','#C84B32','#3B7EA1','#F2F2EE','#5E9C55'],lit='';
  items.forEach(function(p){
    var x=p[0],y=p[1],k=.28+(y-HZ)/(H-HZ)*1.35,rot=(rnd()*360).toFixed(0),r=rnd(),g='';
    if(r<.32){var c=pick(WH),l=(26+rnd()*14).toFixed(0);g='<rect x="'+(-l/2)+'" y="-6" width="'+l+'" height="12" rx="5" fill="'+(rnd()<.3?'#9FC9C4':c)+'" stroke="#000" stroke-opacity=".18"/><rect x="'+(l/2-1)+'" y="-3.5" width="6" height="7" rx="1.5" fill="'+pick(CAP)+'"/>';}
    else if(r<.52){g='<circle r="'+(3+rnd()*2.5).toFixed(1)+'" fill="'+pick(CAP)+'" stroke="#000" stroke-opacity=".2"/>';}
    else if(r<.66){g='<path d="M-12 -4 c6 -10 22 -8 26 2 c4 10 -6 16 -14 14 c-10 -2 -16 -8 -12 -16z" fill="#F1F5F2" fill-opacity="'+(.35+rnd()*.3).toFixed(2)+'" stroke="#fff" stroke-opacity=".3"/>';}
    else if(r<.76){g='<path d="M-8 -9 h16 l-3 18 h-10z" fill="'+pick(WH)+'" stroke="#000" stroke-opacity=".18"/>';}
    else if(r<.85){g='<rect x="-5" y="-8" width="10" height="16" rx="2.5" fill="'+(rnd()<.5?'#B5533C':'#A9B4B4')+'" stroke="#000" stroke-opacity=".2"/>';}
    else if(r<.9){g='<path d="M-14 0 q 5 -8 10 0 t 10 0 t 10 0 M-12 4 q 5 -8 10 0 t 10 0" fill="none" stroke="'+(rnd()<.6?'#D9622B':'#3F7FA6')+'" stroke-width="1.6"/>';}
    else{g='<ellipse rx="'+(4+rnd()*5).toFixed(1)+'" ry="'+(2.5+rnd()*2).toFixed(1)+'" fill="'+pick(['#6E6A5A','#5A5E52','#8A8370'])+'"/>';}
    lit+='<g transform="translate('+x.toFixed(0)+' '+y.toFixed(1)+') scale('+k.toFixed(2)+') rotate('+rot+')">'+g+'</g>';
  });
  o.push(lit);
  /* haze so the far bottom fades into the water */
  o.push('<rect x="0" y="'+(HZ-50)+'" width="1440" height="170" fill="url(#sw2)"/>');
  /* a few weeds */
  o.push('<g fill="none" stroke-linecap="round"><path class="sw" d="M70 330 C 60 290 86 270 72 230 S 84 180 76 160" stroke="#3F6A49" stroke-width="7"/><path class="sw s2" d="M1330 340 C 1318 296 1346 272 1330 232 S 1344 182 1334 154" stroke="#355C40" stroke-width="7"/><path class="sw s3" d="M760 300 C 750 276 772 254 760 226" stroke="#4A6B43" stroke-width="5"/></g>');
  var silt='';for(var i=0;i<26;i++)silt+='<circle cx="'+(rnd()*W).toFixed(0)+'" cy="'+(80+rnd()*260).toFixed(0)+'" r="'+(.8+rnd()*1.4).toFixed(1)+'" fill="#E8E2CF" opacity=".35"/>';
  o.push(silt);
  svg.innerHTML=o.join('');
})();

/* ---------- priority navigation ---------- */
(function(){
  var nav=document.getElementById('nav'),more=document.getElementById('navmore'),btn=document.getElementById('menu');if(!nav||!more||!btn)return;
  var links=[].slice.call(nav.querySelectorAll('a'));
  function fit(){
    links.forEach(function(a){a.classList.remove('hid')});
    var hidden=[];
    if(getComputedStyle(nav).display==='none'){hidden=links.slice()}
    else{
      var gap=parseFloat(getComputedStyle(nav).columnGap)||0;
      var used=function(){var s=0,n=0;links.forEach(function(a){if(!a.classList.contains('hid')){s+=a.getBoundingClientRect().width;n++}});return s+Math.max(0,n-1)*gap};
      btn.classList.remove('show');
      if(used()>nav.clientWidth+1){
        btn.classList.add('show');
        var cur=nav.querySelector('a[aria-current=page]');
        for(var i=links.length-1;i>=0&&used()>nav.clientWidth+1;i--){if(links[i]===cur)continue;links[i].classList.add('hid');hidden.unshift(links[i])}
      }
    }
    btn.classList.toggle('show',hidden.length>0);
    more.innerHTML='';
    hidden.forEach(function(a){var c=a.cloneNode(true);c.classList.remove('hid');more.appendChild(c)});
    if(!hidden.length)more.classList.remove('open');
  }
  window.TJ_NAVFIT=fit;
  var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(fit,60)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
  addEventListener('load',fit);setTimeout(fit,0);setTimeout(fit,400);
  if(window.ResizeObserver)new ResizeObserver(function(){clearTimeout(t);t=setTimeout(fit,40)}).observe(document.querySelector('.top .w'));
  more.addEventListener('click',function(e){if(e.target.closest('a')){more.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
})();

/* ---------- scale the story panel so it never runs past the window ---------- */
(function(){
  var v=document.getElementById('stvis');if(!v)return;var stick=v.closest('.st-stick')||v.parentNode,raf;
  function fit(){
    if(innerWidth<901||!v.offsetParent){v.style.transform='';return}
    var dots=document.getElementById('stdots'),avail=stick.clientHeight-(dots&&dots.offsetParent?dots.offsetHeight+14:0),need=v.offsetHeight;
    v.style.transformOrigin='50% 50%';v.style.transform=(need>avail&&avail>0)?'scale('+Math.max(.5,avail/need).toFixed(3)+')':'';
  }
  function soon(){cancelAnimationFrame(raf);raf=requestAnimationFrame(fit)}
  new MutationObserver(soon).observe(v,{childList:true,subtree:true,characterData:true});
  addEventListener('resize',soon);addEventListener('load',soon);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
  v.addEventListener('load',soon,true);soon();
})();

/* ---------- methodology flow: draw every connector from the real box positions ---------- */
(function(){
  var fd=document.getElementById('fd');if(!fd)return;
  var NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.setAttribute('class','fd-svg');svg.setAttribute('aria-hidden','true');fd.insertBefore(svg,fd.firstChild);
  var q=function(sel){return fd.querySelector(sel)},n=function(id){return q('[data-m="'+id+'"]')};
  function box(el){var r=el.getBoundingClientRect(),f=fd.getBoundingClientRect();return {l:r.left-f.left,t:r.top-f.top,r:r.right-f.left,b:r.bottom-f.top,cx:(r.left+r.right)/2-f.left,cy:(r.top+r.bottom)/2-f.top}}
  var C='#0F6170',R='#B8452F',out;
  function path(d,col){out+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round" marker-end="url(#fa'+(col==R?'r':'t')+')"/>'}
  function seg(d,col){out+='<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round"/>'}
  function label(x,y,t,col,anchor){out+='<text x="'+x+'" y="'+y+'" fill="'+col+'" font-size="11.5" font-weight="800" text-anchor="'+(anchor||'middle')+'" font-family="inherit">'+t+'</text>'}
  /* a to b: side by side -> straight across, otherwise down, across, down */
  function link(a,b,col,o){o=o||{};var A=box(a),B=box(b),g=2;
    if(B.l>=A.r-4&&!o.down){var y=Math.max(B.t+10,Math.min(B.b-10,A.cy));if(y<A.t||y>A.b)y=A.cy;path('M'+A.r+' '+y+' H'+(B.l-g),col);return {x:(A.r+B.l)/2,y:y}}
    var x1=o.x1!=null?o.x1:A.cx,x2=o.x2!=null?o.x2:(o.straight?x1:B.cx),y1=A.b,y2=B.t-g;
    if(Math.abs(x1-x2)<1)path('M'+x1+' '+y1+' V'+y2,col);
    else{var my=o.my!=null?o.my:(y1+B.t)/2;path('M'+x1+' '+y1+' V'+my+' H'+x2+' V'+y2,col)}
    return {x:x1,y:(y1+y2)/2}}
  function draw(){
    if(!fd.offsetParent)return;
    var f=fd.getBoundingClientRect();svg.setAttribute('viewBox','0 0 '+f.width+' '+f.height);
    out='<defs><marker id="fat" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+C+'"/></marker><marker id="far" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0L10 5L0 10z" fill="'+R+'"/></marker></defs>';
    ['1','2','3','4','5','6','7'].forEach(function(id,i,a){if(i<a.length-1)link(n(id),n(a[i+1]),C)});
    link(n('7'),n('8'),C);
    var D=box(n('8')),stop=q('.fstop'),S=box(stop);
    /* NO: from the right corner of the diamond */
    var yNo=Math.max(S.t+10,Math.min(S.b-10,D.cy));
    if(Math.abs(yNo-D.cy)<1){path('M'+D.r+' '+D.cy+' H'+(S.l-2),R);label((D.r+S.l)/2,D.cy-8,(q('.fa.no small')||{}).textContent||'TIDAK',R)}
    else{path('M'+D.r+' '+D.cy+' H'+((D.r+S.l)/2)+' V'+yNo+' H'+(S.l-2),R);label((D.r+S.l)/2,Math.min(D.cy,yNo)-8,(q('.fa.no small')||{}).textContent||'TIDAK',R)}
    /* YES: from the bottom corner straight down into the first panel */
    var P1=q('.fp'),P1b=box(P1);path('M'+D.cx+' '+D.b+' V'+(P1b.t-2),C);label(D.cx+10,(D.b+P1b.t)/2+4,(q('.fd-yes small')||{}).textContent||'YA',C,'start');
    link(n('9'),n('10'),C);link(n('10'),n('11'),C);
    var P2=fd.querySelectorAll('.fp')[1];link(n('11'),P2,C,{straight:true});
    var T=n('S'),w=q('.fb.win'),off=q('.fb.off'),Tb=box(T),Wb=box(w),Ob=box(off),my=(Tb.b+Math.min(Wb.t,Ob.t))/2;
    seg('M'+Tb.cx+' '+Tb.b+' V'+my,C);path('M'+Tb.cx+' '+my+' H'+Wb.cx+' V'+(Wb.t-2),C);path('M'+Tb.cx+' '+my+' H'+Ob.cx+' V'+(Ob.t-2),C);
    link(w,n('12'),C,{my:box(n('12')).t-20});
    link(n('12'),n('13'),C);link(n('13'),n('14'),C);
    svg.innerHTML=out;
  }
  var raf;function soon(){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
  addEventListener('resize',soon);addEventListener('load',soon);addEventListener('hashchange',function(){setTimeout(soon,60)});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(soon);
  if(window.ResizeObserver)new ResizeObserver(soon).observe(fd);
  new MutationObserver(function(ms){if(ms.some(function(m){return !svg.contains(m.target)&&m.target!==svg}))soon()}).observe(fd,{characterData:true,subtree:true,childList:true});
  setTimeout(soon,0);setTimeout(soon,500);
})();

