/* TirtaJawa language toggle (Indonesian / English).
   The site is written in Indonesian. In English mode every visible text node and the
   placeholder / aria-label / title attributes are looked up in TJ_EN (i18n-en.js).
   Region names and numbers are masked as {0}, {1}, ... so one entry covers every region,
   and numbers are converted from Indonesian (2.810 / 11,2) to English (2,810 / 11.2) format. */
(function(){
  var L='id';
  try{var u=new URLSearchParams(location.search).get('lang');if(u==='en'||u==='id')L=u;else L=localStorage.getItem('tj-lang')||'id'}catch(e){}
  if(L!=='en')L='id';
  var EN=window.TJ_EN||{};
  var PROV={'Jawa Barat':'West Java','Jawa Tengah':'Central Java','Jawa Timur':'East Java','DI Yogyakarta':'DI Yogyakarta','Banten':'Banten'};
  var names=[];
  try{names=ROWS.map(function(r){return r[0]})}catch(e){}
  names=names.concat(Object.keys(PROV)).filter(function(v,i,a){return v&&a.indexOf(v)===i}).sort(function(a,b){return b.length-a.length});
  var escRe=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')};
  var NAMESET={};names.forEach(function(n){NAMESET[n]=1});
  var RE=new RegExp('('+names.map(escRe).join('|')+')|(\\d+(?:[.,]\\d+)*)','g');

  function conv(tok){
    if(PROV[tok])return PROV[tok];
    if(NAMESET[tok])return tok;
    if(/^\d{4}$/.test(tok))return tok;
    // Indonesian number -> English: ',' is decimal, '.' + 3 digits is thousands
    return tok.replace(/[.,]/g,function(c,i){
      if(c===',')return '.';
      return /^\d{3}(\D|$)/.test(tok.slice(i+1))?',':'.';
    });
  }
  function key(t){var toks=[];var k=t.replace(RE,function(m){toks.push(m);return '{'+(toks.length-1)+'}'});return [k,toks]}
  function tr(s){
    var m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),t=m[2];
    if(!t)return null;
    var kt=key(t),k=kt[0],toks=kt[1],e=EN[k];
    if(e==null){
      if(/[A-Za-z]/.test(k.replace(/\{\d+\}/g,''))){
        // generated sentences (profile narratives, comparisons) are translated phrase by phrase
        var r=k,hit=false,R=(window.TJ_EN_RULE_SCOPE||/^$/).test(k)?(window.TJ_EN_RULES||[]):[];
        for(var i=0;i<R.length;i++){var r2=r.replace(R[i][0],R[i][1]);if(r2!==r){hit=true;r=r2}}
        if(!hit||r===k)return null;                               // untranslated text stays as is
        e=r;
      }else e=k;                                                  // only names / numbers / symbols
    }
    var out=e.replace(/\{(\d+)\}/g,function(_,i){return toks[i]!=null?conv(toks[i]):''});
    return m[1]+out+m[3];
  }
  var done=new WeakMap(),ATTR=['placeholder','aria-label','title'];
  function skip(el){return !el||el.closest('script,style,.notr,[translate=no]')}
  /* house style: no em dashes, no spaced dashes and no semicolons in visible text (both languages) */
  function clean(t){
    if(!/[—;]|\s–\s/.test(t))return t;
    return t.replace(/\s*—\s*/g,', ').replace(/\s+–\s+/g,', ').replace(/;\s*(\S)?/g,function(m,c){return c?'. '+c.toUpperCase():'.'});
  }
  function hard(el){return !el||el.closest('script,style,#tpl')}
  function doText(n){
    if(done.get(n)===n.nodeValue)return;
    var p=n.parentElement;if(hard(p))return;
    var o=(L==='en'&&!skip(p))?tr(n.nodeValue):null,v=clean(o!=null?o:n.nodeValue);
    if(v!==n.nodeValue)n.nodeValue=v;
    done.set(n,n.nodeValue);
  }
  function doAttrs(el){
    if(hard(el))return;
    for(var i=0;i<ATTR.length;i++){var a=ATTR[i],v=el.getAttribute(a);if(!v)continue;
      var mk='__tj_'+a;if(el[mk]===v)continue;
      var o=(L==='en'&&!skip(el))?tr(v):null,w=clean(o!=null?o:v);if(w!==v)el.setAttribute(a,w);el[mk]=el.getAttribute(a)}
  }
  function walk(root){
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1)return;
    doAttrs(root);
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
    while(n=w.nextNode()){if(n.nodeType===3)doText(n);else doAttrs(n)}
  }
  // English questions typed into the FAQ box are mapped onto the Indonesian keywords the answer engine understands
  function q(v){
    if(L!=='en')return v;
    var s=' '+v+' ';
    var R=[[/\b([A-Za-z]+) regency\b/gi,'Kab. $1'],[/\bregency of ([A-Za-z]+)/gi,'Kab. $1'],[/\b([A-Za-z]+) city\b/gi,'Kota $1'],[/\bcity of ([A-Za-z]+)/gi,'Kota $1'],
      [/\bwhy\b|\bwhat causes\b|\bhow come\b/gi,'kenapa'],[/\bcompare\b|\bversus\b|\bvs\.?\b/gi,'bandingkan'],[/\band\b/gi,'dan'],
      [/\bsafe\b|\bclean\b|\bdrinkable\b|\bdrinking\b/gi,'aman'],[/\bhighest\b|\bmost\b|\bworst\b/gi,'tertinggi'],[/\blowest\b|\bleast\b/gi,'terendah'],
      [/\bwhat is\b|\bwhat's\b|\bwhat are\b|\bexplain\b/gi,'apa itu'],[/\bmeaning\b|\bmean\b/gi,'arti'],[/\bflood(s|ing|ed)?\b/gi,'banjir'],
      [/\bindustr(y|ies|ial)\b/gi,'industri'],[/\bfactor(y|ies)\b/gi,'pabrik'],[/\b(waste|garbage|trash|rubbish)\b/gi,'sampah'],[/\bburning\b|\bdumping\b|\billegal\b/gi,'ilegal'],
      [/\bfertili[sz]ers?\b/gi,'pupuk'],[/\bcoast(al)?\b|\bsea\b/gi,'laut'],[/\bdeforestation\b|\bforests?\b/gi,'hutan'],[/\btrees?\b/gi,'pohon'],[/\brecycl\w*/gi,'daur ulang'],
      [/\bclusters?\b/gi,'klaster'],[/\bpolluted\b|\bpollution\b/gi,'tercemar']];
    R.forEach(function(r){s=s.replace(r[0],r[1])});
    return s.trim();
  }
  window.TJ_I18N={lang:L,tr:tr,q:q,conv:conv,key:key,clean:clean};
  document.documentElement.lang=L;
  function setup(){
    var b=document.getElementById('lang');
    if(b){var sp=b.querySelectorAll('span');sp[0].classList.toggle('on',L==='id');sp[1].classList.toggle('on',L==='en');
      b.setAttribute('aria-label',L==='en'?'Switch language to Indonesian':'Ganti bahasa ke English');
      b.setAttribute('title',L==='en'?'Bahasa Indonesia':'English');
      b.classList.add('notr');
      b.addEventListener('click',function(){var nl=L==='en'?'id':'en';try{localStorage.setItem('tj-lang',nl)}catch(e){}
        var p=new URLSearchParams(location.search);p.set('lang',nl);location.href=location.pathname+'?'+p.toString()+location.hash})}
    if(L==='en'&&EN.__title)document.title=EN.__title;
    walk(document.body);
    new MutationObserver(function(ms){ms.forEach(function(m){
      if(m.type==='characterData')doText(m.target);
      else if(m.type==='attributes')doAttrs(m.target);
      else m.addedNodes.forEach(walk);
    })}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
