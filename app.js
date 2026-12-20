/* TirtaJawa app. Data: data.js (ROWS, PROVS), geo.js (GEO). */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(v,d=1)=>Number(v).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const int=v=>Number(v).toLocaleString('id-ID');
const sum=a=>a.reduce((s,v)=>s+v,0);
const slug=s=>s.toLowerCase().replace(/\./g,'').replace(/[^a-z0-9]+/g,'-');

/* ---------- icons ---------- */
const IC={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',scale:'<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0zM8 21h8"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',layers:'<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>',leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19 13 11"/>',book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 5v16"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',doc:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',check:'<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',down:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',river:'<path d="M3 8c3-2 6-2 9 0s6 2 9 0M3 13c3-2 6-2 9 0s6 2 9 0M3 18c3-2 6-2 9 0s6 2 9 0"/>',drop:'<path d="M12 3s-6 7-6 11a6 6 0 0 0 12 0c0-4-6-11-6-11z"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',factory:'<path d="M3 21V11l6 4v-4l6 4V5h4v16z"/>',users:'<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-5"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>'};
const icon=(n,s=18)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i,e.classList.contains('ic')?20:18));

/* ---------- data ---------- */
const XK=["X1","X2","X3","X4","X5","X6","X7","X8","X9","X10"];
const DATA=ROWS.map((a,i)=>{const r={i,nama:a[0],prov:PROVS[a[1]],lat:a[2],lon:a[3],y:a[4],n:a[5],pct:100*a[4]/a[5]};XK.forEach((k,j)=>r[k]=a[6+j]);r.slug=slug(r.nama);return r;});
const BYN=Object.fromEntries(DATA.map(r=>[r.nama,r]));
const Y=sum(DATA.map(r=>r.y)),N=sum(DATA.map(r=>r.n)),AVG=100*Y/N;
const PROVL=[...new Set(DATA.map(r=>r.prov))];
const PAVG=Object.fromEntries(PROVL.map(p=>{const rs=DATA.filter(r=>r.prov==p);return [p,100*sum(rs.map(r=>r.y))/sum(rs.map(r=>r.n))]}));
const byPct=[...DATA].sort((a,b)=>b.pct-a.pct);byPct.forEach((r,i)=>r.rk=i+1);
[...DATA].sort((a,b)=>b.y-a.y||b.pct-a.pct).forEach((r,i)=>r.rkY=i+1);DATA.forEach(r=>r.rr=r.rk);
const quant=(k,q)=>{const s=DATA.map(r=>r[k]).sort((a,b)=>a-b),p=(s.length-1)*q,lo=Math.floor(p);return s[lo]+(s[Math.ceil(p)]-s[lo])*(p-lo)};
const MED=Object.fromEntries(XK.map(k=>[k,quant(k,.5)])),Q1=Object.fromEntries(XK.map(k=>[k,quant(k,.25)])),Q3=Object.fromEntries(XK.map(k=>[k,quant(k,.75)]));
const SD=Object.fromEntries(XK.map(k=>{const v=DATA.map(r=>r[k]),m=sum(v)/v.length;return [k,Math.sqrt(sum(v.map(x=>(x-m)**2))/(v.length-1))]}));

const XV={
X1:["Desa berbasis industri","Desa_Penghasilan_Industri","Desa/kelurahan yang sumber penghasilan utama sebagian besar penduduknya dari industri","Tabel 1.5"],
X2:["Desa di tepi laut","Desa_Tepi_Laut","Desa/kelurahan yang wilayahnya berbatasan dengan laut","Tabel 1.4"],
X3:["Desa dengan sentra industri","Desa_Sentra_Industri","Desa/kelurahan yang memiliki sentra industri","Tabel 5.6"],
X4:["Pengolahan/daur ulang sampah","Desa_Olah_Daur_Ulang_Sampah","Desa/kelurahan yang ada kegiatan pengolahan atau daur ulang sampah","Tabel 2.7"],
X5:["Peningkatan pupuk kimia","Desa_Naik_Pupuk_Kimia","Desa/kelurahan yang mengalami peningkatan penggunaan pupuk kimia dalam lima tahun terakhir","Tabel 8.3"],
X6:["Penggundulan hutan","Desa_Deforestasi","Desa/kelurahan yang mengalami penggundulan hutan dalam lima tahun terakhir","Tabel 8.3"],
X7:["Peningkatan pembakaran/pembuangan sampah ilegal","Desa_Bakar_Buang_Sampah_Ilegal","Desa/kelurahan yang mengalami peningkatan pembakaran atau pembuangan sampah ilegal dalam lima tahun terakhir","Tabel 8.3"],
X8:["Peningkatan pabrik/industri","Desa_Naik_Pabrik_Industri","Desa/kelurahan yang mengalami peningkatan jumlah pabrik atau industri dalam lima tahun terakhir","Tabel 8.3"],
X9:["Mengalami banjir","Desa_Banjir","Desa/kelurahan yang mengalami banjir pada Januari 2024 sampai Mei 2025","Tabel 8.2"],
X10:["Penanaman/pemeliharaan pohon","Desa_Penanaman_Pohon","Desa/kelurahan yang ada kegiatan penanaman atau pemeliharaan pohon","Tabel 2.7"]};
const XN=k=>XV[k][0];
/* median local IRR and number of significant regions (GWCOMPR, from the research output) */
const IRR={X7:[1.293,113],X1:[1.231,113],X5:[0.714,81],X2:[0.861,53],X9:[1.144,44],X8:[1.125,39],X6:[1.032,6],X10:[0.942,0],X3:[1.061,0],X4:[1.013,0]};
const LISA_Y={"Kota Depok":"HH","Kab. Cianjur":"LH","Kab. Purwakarta":"LH","Kab. Purbalingga":"LH","Kab. Batang":"LH","Kota Tangerang":"LH","Kota Tangerang Selatan":"LH"};
const LISA_R={"Kab. Rembang":"LL","Kab. Pati":"HL","Kab. Brebes":"LH","Kab. Tuban":"LL","Kota Surabaya":"HL"};
const LC={HH:["#C0392B","Tinggi-Tinggi (HH)","wilayah dengan nilai tinggi yang dikelilingi tetangga bernilai tinggi"],LL:["#2C6FB0","Rendah-Rendah (LL)","wilayah dengan nilai rendah yang dikelilingi tetangga bernilai rendah"],HL:["#E8956B","Tinggi-Rendah (HL)","wilayah dengan nilai tinggi yang dikelilingi tetangga bernilai rendah"],LH:["#8EC3E0","Rendah-Tinggi (LH)","wilayah dengan nilai rendah yang dikelilingi tetangga bernilai tinggi"],NS:["#E5EAED","Tidak signifikan","tidak ada pola lokal yang signifikan"]};
DATA.forEach(r=>{r.ly=LISA_Y[r.nama]||'NS';r.lr=LISA_R[r.nama]||'NS'});

/* ---------- colour scales ---------- */
const PAL=['#EEF6F0','#CFE6DF','#9CCFCB','#5BAFB8','#248FA5','#17324D'];
const SCALES={pct:[5,10,15,20,30],y:[10,20,30,50,80]};
XK.forEach(k=>SCALES[k]=[.2,.4,.6,.8].map(q=>+quant(k,q).toFixed(1)));
const cls=(v,b)=>{let i=0;while(i<b.length&&v>=b[i])i++;return i};
const pal=n=>n==6?PAL:[PAL[0],PAL[1],PAL[3],PAL[4],PAL[5]];
const color=(k,v)=>{const b=SCALES[k];return pal(b.length+1)[cls(v,b)]};
const LAYERS=[["pct","Persentase desa yang melaporkan pencemaran air","Persentase desa/kelurahan yang melaporkan pencemaran air terhadap seluruh desa/kelurahan di wilayah itu. Ini indikator utama TirtaJawa.","%"],
["y","Jumlah desa yang melaporkan pencemaran air","Jumlah absolut desa/kelurahan yang melaporkan pencemaran air. Wilayah dengan banyak desa cenderung punya angka lebih besar, jadi bandingkan juga dengan persentasenya.","desa"],
...XK.map(k=>[k,k+": "+XN(k),XV[k][2]+". Dalam % desa/kelurahan. Kelas warna berdasarkan kuintil 113 wilayah.","%"]),
["ly","Klaster LISA: laju desa tercemar","Klaster lokal dari LISA pada laju desa tercemar (Y/N), KNN k = 8. 7 dari 113 wilayah signifikan.",""],
["lr","Klaster LISA: residual model baseline","Klaster lokal dari LISA pada residual model COM-Poisson global. 5 dari 113 wilayah signifikan. Berbeda dari LISA laju desa tercemar.",""]];
function legendHTML(k){
 if(k=='ly'||k=='lr')return `<div class="lisaL">${['HH','LL','HL','LH','NS'].map(c=>`<div><span class="sw" style="background:${LC[c][0]}"></span>${LC[c][1]}</div>`).join('')}</div>`;
 const b=SCALES[k],p=pal(b.length+1),u=k=='y'?'':'%',lab=i=>i==0?`di bawah ${fmt(b[0],k=='y'?0:1)}${u}`:i==b.length?`${fmt(b[i-1],k=='y'?0:1)}${u} ke atas`:`${fmt(b[i-1],k=='y'?0:1)} sampai ${fmt(b[i],k=='y'?0:1)}${u}`;
 return `<div class="lisaL">${p.map((c,i)=>`<div><span class="sw" style="background:${c}"></span>${lab(i)}</div>`).join('')}</div>`;
}
function rampHTML(k){const b=SCALES[k],p=pal(b.length+1);return `<b class="sm">${k=='pct'?'Persentase desa tercemar':'Jumlah desa tercemar'}</b><div class="ramp">${p.map(c=>`<i style="background:${c}"></i>`).join('')}</div><div class="rl sm"><span>Rendah</span><span>Tinggi</span></div>`}
const val=(r,k)=>k=='ly'||k=='lr'?LC[r[k]][1]:k=='y'?int(r.y)+' desa':fmt(r[k])+'%';

/* ---------- map factory ---------- */
const HASL=!!window.L,JB=[[-8.85,105.1],[-5.85,114.65]];
/* centroid of the largest polygon ring of each region, for bubbles */
const CEN={};GEO.features.forEach(f=>{const g=f.geometry,polys=g.type=='Polygon'?[g.coordinates]:g.coordinates;let best=null,ba=0;
 polys.forEach(p=>{const r=p[0];let A=0,cx=0,cy=0;for(let i=0,j=r.length-1;i<r.length;j=i++){const c=r[j][0]*r[i][1]-r[i][0]*r[j][1];A+=c;cx+=(r[j][0]+r[i][0])*c;cy+=(r[j][1]+r[i][1])*c}
  if(Math.abs(A)>ba){ba=Math.abs(A);best=[cy/(3*A),cx/(3*A)]}});CEN[f.properties.i]=best});
const bubR=y=>3+Math.sqrt(y)*1.7;
function makeMap(el,opt={}){
 if(!HASL){$(el).innerHTML='<p class="sm mut" style="padding:16px">Peta tidak dapat dimuat. Periksa koneksi internet lalu muat ulang halaman.</p>';return null}
 const m=L.map(el,{scrollWheelZoom:false,zoomSnap:.25,attributionControl:!opt.mini}).setView([-7.35,110.3],opt.z||7);
 L.tileLayer('https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',{maxZoom:12,attribution:'© OpenStreetMap, © CARTO'}).addTo(m);
 const st={k:opt.k||'pct',sel:null,filter:'',lisa:'',mode:'choro'};
 const fillOf=r=>(st.k=='ly'||st.k=='lr')?LC[r[st.k]][0]:color(st.k,r[st.k]);
 const keep=r=>(!st.filter||r.prov==st.filter)&&(!st.lisa||r[st.lisa.slice(0,2)]==st.lisa.slice(3));
 const tip=r=>`<b>${esc(r.nama)}</b> <span style="color:#5A6B7B">${esc(r.prov)}</span><br>${int(r.y)} dari ${int(r.n)} desa melaporkan (${fmt(r.pct)}%)${!['pct','y'].includes(st.k)?'<br>'+esc((LAYERS.find(l=>l[0]==st.k)||[])[1]||'')+': <b>'+val(r,st.k)+'</b>':''}<br>Urutan ${r.rk} dari 113 · LISA: ${r.ly=='NS'?'tidak signifikan':r.ly}`;
 const lay=L.geoJSON(GEO,{style:f=>style(f),onEachFeature:(f,l)=>{const r=DATA[f.properties.i];
  l.bindTooltip(()=>tip(r),{sticky:true});
  l.on({mouseover:()=>{l.setStyle({weight:2.5,color:'#17324D'});opt.hover&&opt.hover(r)},mouseout:()=>lay.resetStyle(l),click:()=>opt.click&&opt.click(r)});
  l.feature._r=r}}).addTo(m);
 const bub=L.layerGroup();
 DATA.slice().sort((a,b)=>b.y-a.y).forEach(r=>{const c=L.circleMarker(CEN[r.i]||[r.lat,r.lon],{radius:bubR(r.y)});c._r=r;c.bindTooltip(()=>tip(r));c.on({mouseover:()=>opt.hover&&opt.hover(r),click:()=>opt.click&&opt.click(r)});bub.addLayer(c)});
 function style(f){const r=DATA[f.properties.i],out=!keep(r),sel=r.nama==st.sel;
  if(st.mode=='bubble')return {fillColor:'#EEF2F4',fillOpacity:out?.3:.9,color:sel?'#F2B134':'#C9D4DA',weight:sel?3:.7,opacity:1};
  return {fillColor:fillOf(r),fillOpacity:out?.12:.88,color:sel?'#F2B134':'#fff',weight:sel?3:.7,opacity:out?.3:1}}
 function bstyle(){bub.eachLayer(c=>{const r=c._r,out=!keep(r);c.setStyle({fillColor:fillOf(r),fillOpacity:out?.08:.85,color:r.nama==st.sel?'#F2B134':out?'#d9e1e5':'#17324D',weight:r.nama==st.sel?3:1,opacity:out?.4:.9})})}
 function redraw(){lay.setStyle(style);if(st.mode=='bubble'){bstyle();if(!m.hasLayer(bub))bub.addTo(m)}else if(m.hasLayer(bub))m.removeLayer(bub)}
 function fitKeep(){const ls=lay.getLayers().filter(l=>keep(l.feature._r));if(!st.filter&&!st.lisa||!ls.length)m.fitBounds(JB);else m.fitBounds(L.featureGroup(ls).getBounds(),{padding:[20,20],maxZoom:9})}
 m.fitBounds(JB);
 setTimeout(()=>{m.invalidateSize();m.fitBounds(JB)},80);
 return {m,lay,st,set(k){st.k=k;redraw()},mode(md){st.mode=md;redraw()},filter(p){st.filter=p;redraw();fitKeep()},lisa(v){st.lisa=v;redraw();fitKeep()},
  focus(n,zoom=true){st.sel=n;redraw();const l=lay.getLayers().find(l=>l.feature._r.nama==n);if(l){zoom&&m.fitBounds(l.getBounds(),{maxZoom:9,padding:[40,40]});l.bringToFront()}},
  reset(){Object.assign(st,{sel:null,filter:'',lisa:'',mode:'choro',k:opt.k||'pct'});redraw();m.fitBounds(JB)},
  fix(){m.invalidateSize();if(!st.filter&&!st.lisa&&!(st.sel&&!opt.mini))m.fitBounds(JB)}};
}

/* ---------- selects ---------- */
const alpha=[...DATA].sort((a,b)=>a.nama.localeCompare(b.nama,'id'));
const opts=sel=>PROVL.map(p=>`<optgroup label="${esc(p)}">${alpha.filter(r=>r.prov==p).map(r=>`<option${r.nama==sel?' selected':''}>${esc(r.nama)}</option>`).join('')}</optgroup>`).join('');
let CUR='Kota Pekalongan';

/* ---------- narrative helpers ---------- */
function cmpWord(a,b){const d=a-b;return Math.abs(d)<.05?'sama dengan':d>0?'lebih tinggi dari':'lebih rendah dari'}
function narrative(r){
 const out=[];
 out.push(`Di ${r.nama}, <b>${int(r.y)} dari ${int(r.n)}</b> desa/kelurahan (${fmt(r.pct)}%) melaporkan pencemaran air pada Podes 2025. Angka ini ${cmpWord(r.pct,AVG)} rata-rata wilayah studi (${fmt(AVG)}%) dan ${cmpWord(r.pct,PAVG[r.prov])} rata-rata ${r.prov} (${fmt(PAVG[r.prov])}%). Menurut persentase, wilayah ini di urutan ${r.rk} dari 113.`);
 const hi=XK.filter(k=>r[k]>=Q3[k]&&IRR[k][1]>0),lo=XK.filter(k=>r[k]<=Q1[k]&&IRR[k][1]>0);
 if(hi.length)out.push(`Karakteristik yang termasuk 25% tertinggi di antara 113 wilayah: ${hi.map(k=>`${XN(k).toLowerCase()} (${fmt(r[k])}% desa)`).join(', ')}. ${[['lebih tinggi',hi.filter(k=>IRR[k][0]>1)],['lebih rendah',hi.filter(k=>IRR[k][0]<1)]].filter(g=>g[1].length).map(g=>`Dalam model, ${g[1].join(', ')} berkaitan dengan laju pelaporan yang ${g[0]}.`).join(' ')}`);
 if(lo.length)out.push(`Karakteristik yang termasuk 25% terendah: ${lo.map(k=>`${XN(k).toLowerCase()} (${fmt(r[k])}%)`).join(', ')}.`);
 if(r.ly!='NS')out.push(`LISA laju desa tercemar menandai wilayah ini sebagai <b>${LC[r.ly][1]}</b>, yaitu ${LC[r.ly][2]}.`);
 if(r.lr!='NS')out.push(`LISA residual model baseline menandai wilayah ini sebagai <b>${LC[r.lr][1]}</b>: sisa kesalahan model di sini berbeda pola dengan sekitarnya.`);
 out.push(`<span class="mut sm">Ini gambaran dari laporan desa dan keterkaitan statistik, bukan ukuran kualitas air atau penyebab pencemaran.</span>`);
 return out;
}
const strip=s=>s.replace(/<[^>]+>/g,'');

/* ---------- OVERVIEW ---------- */
$('kpis').innerHTML=[["pin","113","Kabupaten/kota"],["layers","5","Provinsi"],["drop","1 dari "+Math.round(N/Y),`desa melaporkan pencemaran air (${int(Y)} dari ${int(N)} desa, ${fmt(AVG)}%)`],["cal","2025","Tahun data Podes, BPS"]].map(k=>`<div class="kpi"><div class="ic">${icon(k[0],22)}</div><div><b>${k[1]}</b><span>${k[2]}</span></div></div>`).join('');
const minR=byPct[112],maxR=byPct[0];
$('finds').innerHTML=[[`Pelaporan pencemaran air sangat bervariasi antarwilayah`,`dari ${fmt(minR.pct)}% (${minR.nama}) sampai ${fmt(maxR.pct)}% (${maxR.nama}) desa, dengan rata-rata ${fmt(AVG)}%.`],
[`Dua karakteristik berkaitan dengan laju pelaporan yang lebih tinggi di seluruh 113 wilayah`,`yaitu peningkatan pembakaran/pembuangan sampah ilegal (X7) dan desa berbasis industri (X1), menurut GWCOMPR.`],
[`Ada pola spasial, tetapi lemah`,`Moran's I = 0,0666 (p = 0,031). Wilayah bertetangga cenderung mirip, dan 7 wilayah membentuk klaster lokal.`]].map(f=>`<div>${icon('check',20)}<span><b>${f[0]}</b>${f[1]}</span></div>`).join('');
let omap=null;
function ovProfile(n){const r=BYN[n];CUR=n;$('osel').innerHTML=opts(n);
 $('omini').innerHTML=[["Jumlah desa",int(r.n)],["Desa tercemar",int(r.y)],["Persentase",fmt(r.pct)+"%"],["Klaster LISA",r.ly=='NS'?'Tidak signifikan':r.ly]].map(x=>`<div>${x[0]}<b>${x[1]}</b></div>`).join('');
 const mx=Math.max(r.pct,AVG,PAVG[r.prov])*1.1;
 $('obars').innerHTML=[[r.nama,r.pct,'var(--teal)'],['Rata-rata '+r.prov,PAVG[r.prov],'#9fc7d3'],['Rata-rata wilayah studi',AVG,'#7FB8D6']].map(b=>`<div class="bar"><span>${esc(b[0])}</span><i style="width:${b[1]/mx*100}%;background:${b[2]}"></i><b>${fmt(b[1])}%</b></div>`).join('');
 $('onar').textContent=`${r.nama} ${cmpWord(r.pct,AVG)} rata-rata wilayah studi, urutan ${r.rk} dari 113 menurut persentase.`;
 $('ogo').href='#wilayah-'+r.slug; omap&&omap.focus(n,false);
}
$('osel').addEventListener('change',e=>ovProfile(e.target.value));
function ovCompare(){const a=BYN[$('oca').value],b=BYN[$('ocb').value],mx=Math.max(a.pct,b.pct,AVG)*1.15;
 $('ocmp').innerHTML=`<div style="display:flex;gap:18px;align-items:flex-end;height:150px;border-bottom:1px solid var(--line);padding:0 8px">${[[a,'var(--teal)'],[b,'#7FB8D6']].map(([r,c])=>`<div style="flex:1;text-align:center"><b class="sm">${fmt(r.pct)}%</b><div style="height:${r.pct/mx*120}px;background:${c};border-radius:6px 6px 0 0;margin-top:4px"></div></div>`).join('')}</div>
 <div style="display:flex;gap:18px;padding:6px 8px 0" class="sm">${[a,b].map(r=>`<span style="flex:1;text-align:center">${esc(r.nama)}</span>`).join('')}</div>
 <p class="sm" style="margin:12px 0 0">${a.pct==b.pct?`Kedua wilayah punya persentase yang sama.`:`Persentase desa yang melaporkan pencemaran air di <b>${esc((a.pct>b.pct?a:b).nama)}</b> lebih tinggi ${fmt(Math.abs(a.pct-b.pct))} poin persen dibanding ${esc((a.pct>b.pct?b:a).nama)}.`}</p>`;
 $('ocgo').href='#bandingkan';CMP=[a.nama,b.nama];}
let CMP=['Kota Semarang','Kota Surakarta'];
$('oca').innerHTML=opts(CMP[0]);$('ocb').innerHTML=opts(CMP[1]);
$('oca').addEventListener('change',ovCompare);$('ocb').addEventListener('change',ovCompare);
document.querySelectorAll('.seg [data-m]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.seg [data-m]').forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.dataset.m;omap&&omap.set(k);$('oleg').innerHTML=rampHTML(k);$('omt').textContent=k=='pct'?'Persentase desa yang melaporkan pencemaran air':'Jumlah desa yang melaporkan pencemaran air'}));
$('oleg').innerHTML=rampHTML('pct');

/* search */
const q=$('q'),sg=$('sugg');
function sMatch(t){t=t.toLowerCase().replace(/^(kabupaten|kab\.?)\s*/,'').trim();return t?DATA.filter(r=>r.nama.toLowerCase().includes(t)).slice(0,8):[]}
q.addEventListener('input',()=>{const m=sMatch(q.value);sg.innerHTML=m.length?m.map(r=>`<button data-n="${esc(r.nama)}"><span>${esc(r.nama)}</span><span class="sm mut">${esc(r.prov)}</span></button>`).join(''):q.value.trim()?'<button disabled>Tidak ditemukan. Cakupan: Jabar, Jateng, Jatim, Banten, DIY.</button>':'';sg.style.display=q.value.trim()?'block':'none'});
const goR=n=>{sg.style.display='none';location.hash='wilayah-'+BYN[n].slug};
sg.addEventListener('click',e=>{const b=e.target.closest('button[data-n]');b&&goR(b.dataset.n)});
$('qgo').addEventListener('click',()=>{const m=sMatch(q.value);if(m.length)goR(m[0].nama);else q.focus()});
q.addEventListener('keydown',e=>{if(e.key=='Enter'){const m=sMatch(q.value);m.length&&goR(m[0].nama)}if(e.key=='Escape')sg.style.display='none'});
document.addEventListener('click',e=>{if(!e.target.closest('#sbox'))sg.style.display='none'});

/* ---------- PETA ---------- */
let pmap=null;
$('layer').innerHTML=`<optgroup label="Pencemaran air">${LAYERS.slice(0,2).map(l=>`<option value="${l[0]}">${esc(l[1])}</option>`).join('')}</optgroup><optgroup label="Karakteristik wilayah">${LAYERS.slice(2,12).map(l=>`<option value="${l[0]}">${esc(l[1])}</option>`).join('')}</optgroup><optgroup label="Analisis spasial">${LAYERS.slice(12).map(l=>`<option value="${l[0]}">${esc(l[1])}</option>`).join('')}</optgroup>`;
$('pprov').insertAdjacentHTML('beforeend',PROVL.map(p=>`<option>${esc(p)}</option>`).join(''));
$('dl').innerHTML=alpha.map(r=>`<option value="${esc(r.nama)}">`).join('');
function pLegend(){const k=$('layer').value,l=LAYERS.find(x=>x[0]==k);$('lt').textContent=l[1];$('ldesc').textContent=l[2];$('pleg').innerHTML=legendHTML(k)+'<p class="src">Tahun data 2025. Sumber: BPS, Podes 2025.</p>'}
function pHover(r){const k=$('layer').value;$('phov').innerHTML=`<h4 style="font-size:16px">${esc(r.nama)}</h4><p class="sm mut" style="margin:2px 0 10px">${esc(r.prov)}</p>
 <table><tbody><tr><td class="mut">Lapisan terpilih</td><td><b>${val(r,k)}</b></td></tr><tr><td class="mut">Desa melaporkan</td><td>${int(r.y)} dari ${int(r.n)} (${fmt(r.pct)}%)</td></tr><tr><td class="mut">Urutan persentase</td><td>${r.rk} dari 113</td></tr><tr><td class="mut">LISA respons</td><td>${LC[r.ly][1]}</td></tr></tbody></table>
 <a class="btn" style="width:100%;margin-top:12px" href="#wilayah-${r.slug}">Buka profil wilayah</a>`}
const PMD={choro:'Warna wilayah menunjukkan nilai lapisan yang dipilih.',bubble:'Ukuran lingkaran = jumlah desa yang melaporkan pencemaran air. Warna = lapisan yang dipilih.'};
let mleg=null;
function bubLeg(){return `<div class="bl">${[10,50,100].map(v=>`<span><i style="width:${2*bubR(v)}px;height:${2*bubR(v)}px"></i>${v}</span>`).join('')}<span class="sm mut" style="align-self:center">desa</span></div>`}
function mapLeg(){if(!pmap)return;const k=$('layer').value,md=pmap.st.mode;const html=`<b>${esc(LAYERS.find(x=>x[0]==k)[1])}</b>${legendHTML(k)}${md=='bubble'?'<b style="margin-top:8px">Ukuran: desa melaporkan</b>'+bubLeg():''}`;
 if(!mleg){mleg=L.control({position:'bottomright'});mleg.onAdd=()=>{const d=L.DomUtil.create('div','mleg');L.DomEvent.disableClickPropagation(d);return d};mleg.addTo(pmap.m)}
 mleg.getContainer().innerHTML=html}
function pCount(){const p=$('pprov').value,l=$('plisa').value;const n=DATA.filter(r=>(!p||r.prov==p)&&(!l||r[l.slice(0,2)]==l.slice(3))).length;
 $('pcount').innerHTML=(p||l)?`Menampilkan <b>${n}</b> dari 113 wilayah. Wilayah lain dibuat pudar.`:''}
function pAll(){pLegend();if(pmap&&pmap.st.mode=='bubble')$('pleg').insertAdjacentHTML('afterbegin','<b class="sm">Ukuran lingkaran: desa melaporkan</b>'+bubLeg()+'<b class="sm" style="display:block;margin-top:10px">Warna</b>');mapLeg();pCount();$('pmdesc').textContent=PMD[pmap?pmap.st.mode:'choro']}
$('layer').addEventListener('change',()=>{pmap&&pmap.set($('layer').value);pAll()});
$('pprov').addEventListener('change',()=>{pmap&&pmap.filter($('pprov').value);pAll()});
$('plisa').addEventListener('change',()=>{pmap&&pmap.lisa($('plisa').value);pAll()});
$('pq').addEventListener('change',()=>{const r=BYN[$('pq').value]||sMatch($('pq').value)[0];if(r){pmap&&pmap.focus(r.nama);pHover(r)}});
document.querySelectorAll('[data-pm]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-pm]').forEach(x=>x.setAttribute('aria-pressed',x==b));pmap&&pmap.mode(b.dataset.pm);pAll()}));
$('preset').addEventListener('click',()=>{$('layer').value='pct';$('pprov').value='';$('plisa').value='';$('pq').value='';document.querySelectorAll('[data-pm]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.pm=='choro'));if(pmap){pmap.reset();pmap.set('pct')}
 $('phov').innerHTML='<h4 style="font-size:15px">Detail wilayah</h4><p class="sm mut">Arahkan kursor atau klik salah satu wilayah di peta.</p>';pAll()});
$('pmdesc').textContent=PMD.choro;pLegend();

/* ---------- PROFIL ---------- */
function profile(n){const r=BYN[n];if(!r)return;CUR=n;
 $('wn').textContent=r.nama;$('wp').textContent=`${r.prov} · Podes 2025`;$('wsel').innerHTML=opts(n);$('pdfm').textContent='';
 const d=r.pct-AVG;
 $('wk').innerHTML=[["Jumlah desa/kelurahan",int(r.n),"seluruh desa/kelurahan"],["Desa melaporkan pencemaran air",int(r.y),"desa/kelurahan"],["Persentase",fmt(r.pct)+"%",`urutan ${r.rk} dari 113`],["Dibanding rata-rata wilayah studi",(d>=0?'+':'')+fmt(d)+" poin",`rata-rata ${fmt(AVG)}%`]].map(k=>`<div class="kc"><span>${k[0]}</span><b>${k[1]}</b><small>${k[2]}</small></div>`).join('');
 const mx=Math.max(r.pct,AVG,PAVG[r.prov])*1.1;
 $('wcmp').innerHTML=[[r.nama,r.pct,'var(--teal)'],['Rata-rata '+r.prov,PAVG[r.prov],'#9fc7d3'],['Rata-rata wilayah studi (113)',AVG,'#7FB8D6']].map(b=>`<div class="bar"><span>${esc(b[0])}</span><i style="width:${b[1]/mx*100}%;background:${b[2]}"></i><b>${fmt(b[1])}%</b></div>`).join('');
 $('wnar').innerHTML=narrative(r).map(p=>`<p>${p}</p>`).join('');
 $('wx').innerHTML=XK.map(k=>{const mx=Math.max(...DATA.map(x=>x[k]))||1;return `<div class="xrow"><span><b>${k}</b> ${esc(XN(k))}</span><span class="xtrack" title="Median 113 wilayah: ${fmt(MED[k])}%"><i style="width:${r[k]/mx*100}%"></i><em style="left:${MED[k]/mx*100}%"></em></span><b style="text-align:right">${fmt(r[k])}%</b></div>`}).join('')+'<p class="src">Panjang batang relatif terhadap nilai tertinggi tiap variabel.</p>';
 $('wl').innerHTML=[['LISA laju desa tercemar',r.ly],['LISA residual model baseline',r.lr]].map(([t,c])=>`<div class="lc"><span class="sw" style="background:${LC[c][0]}"></span><div><b class="sm">${t}</b><div>${LC[c][1]}</div><div class="sm mut">${c=='NS'?'Tidak ada pola lokal yang signifikan di wilayah ini.':LC[c][2][0].toUpperCase()+LC[c][2].slice(1)+'.'}</div></div></div>`).join('');
}
$('wsel').addEventListener('change',e=>location.hash='wilayah-'+BYN[e.target.value].slug);

/* PDF report */
function loadJsPDF(){return window.jspdf?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
$('pdf').addEventListener('click',async()=>{const r=BYN[CUR];$('pdfm').textContent='Menyiapkan laporan...';
 try{await loadJsPDF()}catch(e){$('pdfm').textContent='Gagal memuat pembuat PDF. Periksa koneksi internet lalu coba lagi.';return}
 try{
 const {jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),W=210,M=16;let y=0;
 const T=(t,x,yy,o={})=>{doc.setFont('helvetica',o.b?'bold':'normal');doc.setFontSize(o.s||10);doc.setTextColor(...(o.c||[23,50,77]));const L=doc.splitTextToSize(t,o.w||W-2*M);doc.text(L,x,yy);return L.length*(o.s||10)*.42};
 const need=h=>{if(y+h>282){doc.addPage();y=18}};
 doc.setFillColor(23,50,77);doc.rect(0,0,W,30,'F');T('TirtaJawa',M,13,{b:1,s:16,c:[255,255,255]});T('Laporan profil wilayah: pelaporan pencemaran air desa, Podes 2025',M,21,{s:10,c:[200,220,230]});
 y=42;y+=T(r.nama,M,y,{b:1,s:20})+1;y+=T(r.prov+'  |  Data tahun 2025  |  Dibuat '+new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),M,y,{s:9.5,c:[90,107,123]})+5;
 const K=[["Jumlah desa/kelurahan",int(r.n)],["Desa melaporkan",int(r.y)],["Persentase",fmt(r.pct)+"%"],["Urutan (persentase)",r.rk+" / 113"]];
 K.forEach((k,i)=>{const x=M+i*44.5;doc.setFillColor(234,243,247);doc.roundedRect(x,y,42,20,2,2,'F');T(k[0],x+3,y+6,{s:8,c:[90,107,123],w:38});T(k[1],x+3,y+15,{b:1,s:13})});y+=30;
 y+=T('Perbandingan persentase',M,y,{b:1,s:12})+2;
 const bars=[[r.nama,r.pct,[18,107,112]],['Rata-rata '+r.prov,PAVG[r.prov],[159,199,211]],['Rata-rata wilayah studi',AVG,[127,184,214]]],mx=Math.max(...bars.map(b=>b[1]))*1.1;
 bars.forEach(b=>{T(b[0],M,y+4,{s:9,w:55});doc.setFillColor(...b[2]);doc.rect(M+58,y,Math.max(1,b[1]/mx*95),5.5,'F');T(fmt(b[1])+'%',M+58+b[1]/mx*95+2,y+4.3,{s:9,b:1});y+=9});y+=4;
 y+=T('Ringkasan',M,y,{b:1,s:12})+2;narrative(r).map(strip).forEach(p=>{const h=doc.splitTextToSize(p,W-2*M).length*4.3;need(h);y+=T(p,M,y,{s:9.5})+2.5});y+=2;
 need(70);y+=T('Karakteristik wilayah (% desa/kelurahan)',M,y,{b:1,s:12})+3;
 doc.setFillColor(243,247,249);doc.rect(M,y-4,W-2*M,6.5,'F');T('Variabel',M+2,y,{b:1,s:8.5});T('Wilayah ini',M+112,y,{b:1,s:8.5});T('Median 113',M+138,y,{b:1,s:8.5});T('Median IRR',M+162,y,{b:1,s:8.5});y+=6.5;
 XK.forEach(k=>{need(7);T(k+'  '+XN(k),M+2,y,{s:8.8,w:108});T(fmt(r[k])+'%',M+112,y,{s:8.8,b:1});T(fmt(MED[k])+'%',M+138,y,{s:8.8});T(fmt(IRR[k][0],3)+(IRR[k][1]?'':' (ts)'),M+162,y,{s:8.8});doc.setDrawColor(225,232,236);doc.line(M,y+2,W-M,y+2);y+=6.3});
 y+=T('ts = tidak signifikan di wilayah mana pun. Median IRR berlaku untuk seluruh wilayah studi, bukan khusus wilayah ini.',M,y+1,{s:8,c:[90,107,123]})+5;
 need(30);y+=T('Klasifikasi LISA',M,y,{b:1,s:12})+2;y+=T('LISA laju desa tercemar: '+LC[r.ly][1],M,y,{s:9.5})+1;y+=T('LISA residual model baseline: '+LC[r.lr][1],M,y,{s:9.5})+5;
 need(50);y+=T('Sumber dan keterbatasan',M,y,{b:1,s:12})+2;
 ['Sumber: BPS, Statistik Potensi Desa (Podes) 2025, provinsi Jawa Barat, Jawa Tengah, Jawa Timur, Banten, DI Yogyakarta.','Podes berisi laporan aparat desa/kelurahan, bukan hasil pengukuran atau uji laboratorium kualitas air. Sedikit laporan belum tentu berarti air lebih bersih.','Hasil model (GWCOMPR, bandwidth q = 112 dari 113 wilayah) menunjukkan keterkaitan statistik, bukan sebab-akibat.','Penelitian: Factors Associated with Water-Polluted Villages in Java: An Overdispersed Count and Geographically Weighted Regression Approach. Britney Angeline Soeseno dan Nadya Angelie Lislie, BINUS University.'].forEach(p=>{need(12);y+=T('- '+p,M,y,{s:8.8,c:[60,75,90]})+1.5});
 doc.save('TirtaJawa_'+r.slug+'.pdf');$('pdfm').textContent='Laporan PDF sudah dibuat. Jika tidak terunduh otomatis, buka website di browser biasa.';
 }catch(e){$('pdfm').textContent='Laporan gagal dibuat: '+e.message}
});

/* ---------- BANDINGKAN ---------- */
function cmpText(a,b){
 const s=[];
 if(a.nama==b.nama)s.push('Kedua pilihan adalah wilayah yang sama. Pilih wilayah lain untuk dibandingkan.');
 else{const hi=a.pct>=b.pct?a:b,lo=hi==a?b:a;
  s.push(a.pct==b.pct?`Persentase desa yang melaporkan pencemaran air di kedua wilayah sama (${fmt(a.pct)}%).`:`<b>${esc(hi.nama)}</b> punya persentase desa yang melaporkan pencemaran air lebih tinggi (${fmt(hi.pct)}%) dibanding <b>${esc(lo.nama)}</b> (${fmt(lo.pct)}%), selisih ${fmt(hi.pct-lo.pct)} poin persen.`);
  s.push(`Terhadap rata-rata wilayah studi (${fmt(AVG)}%): ${esc(a.nama)} ${cmpWord(a.pct,AVG)} rata-rata, ${esc(b.nama)} ${cmpWord(b.pct,AVG)} rata-rata.`);
  s.push(`Dalam jumlah absolut, ${esc(a.nama)} punya ${int(a.y)} desa melaporkan dari ${int(a.n)}, sedangkan ${esc(b.nama)} ${int(b.y)} dari ${int(b.n)}.`);
  const dif=XK.filter(k=>IRR[k][1]>0).map(k=>[k,a[k]-b[k]]).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,3).filter(x=>Math.abs(x[1])>=1);
  if(dif.length)s.push(`Perbedaan terbesar pada variabel yang signifikan di model: ${dif.map(([k,d])=>`${XN(k).toLowerCase()} (${d>0?esc(a.nama):esc(b.nama)} lebih tinggi ${fmt(Math.abs(d))} poin)`).join('; ')}.`);
  s.push(`LISA laju desa tercemar: ${esc(a.nama)} ${LC[a.ly][1].toLowerCase()}, ${esc(b.nama)} ${LC[b.ly][1].toLowerCase()}.`);
  s.push('<span class="sm mut">Perbedaan pelaporan tidak otomatis berarti perbedaan kualitas air yang sebenarnya.</span>');}
 return s;}
function compare(){const a=BYN[$('ca').value],b=BYN[$('cb').value];CMP=[a.nama,b.nama];
 $('cla').textContent=a.nama;$('clb').textContent=b.nama;
 $('ck').innerHTML=[[a,'var(--teal)'],[b,'#7FB8D6']].map(([r,c])=>`<div class="card" style="border-top:4px solid ${c}"><h3 style="font-size:19px">${esc(r.nama)}</h3><p class="sm mut" style="margin:2px 0 12px">${esc(r.prov)}</p><div class="g2" style="gap:10px">${[["Desa melaporkan",int(r.y)],["Jumlah desa",int(r.n)],["Persentase",fmt(r.pct)+"%"],["LISA respons",r.ly=='NS'?'Tidak signifikan':r.ly]].map(k=>`<div style="background:var(--bg);border-radius:10px;padding:10px 12px"><span class="sm mut">${k[0]}</span><b style="display:block;font-size:20px">${k[1]}</b></div>`).join('')}</div><a class="btn ghost" style="margin-top:12px;width:100%" href="#wilayah-${r.slug}">Profil ${esc(r.nama)}</a></div>`).join('');
 const mx=Math.max(a.pct,b.pct,AVG,PAVG[a.prov],PAVG[b.prov])*1.1;
 const rows=[[a.nama,a.pct,'var(--teal)'],[b.nama,b.pct,'#7FB8D6'],...[...new Set([a.prov,b.prov])].map(p=>['Rata-rata '+p,PAVG[p],'#C9D8E0']),['Rata-rata wilayah studi',AVG,'#C9D8E0']];
 $('cpct').innerHTML=rows.map(x=>`<div class="bar"><span>${esc(x[0])}</span><i style="width:${x[1]/mx*100}%;background:${x[2]}"></i><b>${fmt(x[1])}%</b></div>`).join('');
 $('cx').innerHTML=`<div class="cbar sm mut"><span>Variabel</span><span>${esc(a.nama)}</span><span>${esc(b.nama)}</span></div>`+XK.map(k=>{const m=Math.max(...DATA.map(x=>x[k]))||1;return `<div class="cbar"><span><b>${k}</b> ${esc(XN(k))}</span>${[[a,'ca'],[b,'cb']].map(([r,c])=>`<span><span class="t"><i class="${c}" style="width:${r[k]/m*100}%"></i></span><small>${fmt(r[k])}%</small></span>`).join('')}</div>`}).join('');
 const s=cmpText(a,b);
 $('csum').innerHTML=s.map(x=>`<p style="margin:0 0 10px">${x}</p>`).join('');
}
$('ca').addEventListener('change',compare);$('cb').addEventListener('change',compare);
$('cswap').addEventListener('click',()=>{const t=$('ca').value;$('ca').value=$('cb').value;$('cb').value=t;compare()});

/* ---------- INSIGHT ---------- */
const ORDER=Object.keys(IRR);
function fcard(k){const [v,s]=IRR[k],p=Math.round(Math.abs(v-1)*1000)/10,dir=v>1?'lebih tinggi':'lebih rendah',col=s==0?'var(--mut)':v>1?'var(--hi)':'var(--lo)';
 const lab=s==0?'Tidak signifikan':v>1?'Laju lebih tinggi':'Laju lebih rendah';
 const simp=s==0?`Tidak ditemukan keterkaitan yang signifikan dengan laju pelaporan di wilayah mana pun.`:`Wilayah dengan lebih banyak desa yang ${XV[k][2].replace(/^Desa\/kelurahan (yang )?/,'').replace(/ dalam lima tahun terakhir| pada Januari 2024 sampai Mei 2025/,'')} cenderung punya laju desa yang melaporkan pencemaran air sekitar ${fmt(p)}% ${dir}. Keterkaitan ini signifikan di ${s} dari 113 wilayah${s==113?' (seluruh wilayah)':s<57?', jadi sifatnya lokal':''}.`;
 const tech=`Median IRR lokal = ${fmt(v,3)}. Kenaikan 1 simpangan baku ${k} (sekitar ${fmt(SD[k])} poin persen) berkaitan dengan laju harapan desa tercemar ${fmt(p)}% ${dir}, dengan variabel lain tetap. Signifikan (α = 5%) di ${s}/113 wilayah. Uji lokal tidak dikoreksi untuk pengujian berganda.`;
 const extra=k=='X5'?`<p class="sm" style="background:var(--bg);border-radius:10px;padding:8px 12px">Arah ini tidak berarti pupuk kimia mencegah pencemaran. X5 kemungkinan menandai wilayah agraris yang lebih sedikit industri dan permukiman padat, sementara cemaran dari pupuk sulit terlihat sehingga jarang dilaporkan.</p>`:'';
 return `<div class="fc"><div class="hd"><div><div class="code">${k}</div><h4>${esc(XN(k))}</h4></div><div style="text-align:right"><div class="irr" style="color:${col}">${fmt(v,3)}</div><span class="sm mut">median IRR</span></div></div>
 <span class="pill" style="background:${s==0?'var(--bg)':v>1?'#FBE3DC':'var(--green)'};color:${s==0?'var(--mut)':v>1?'#8A2E1C':'#1F5B3E'}">${lab}</span>
 <div class="sig" title="${s} dari 113 wilayah signifikan"><i style="width:${s/113*100}%"></i></div><span class="sm mut">Signifikan di ${s} dari 113 wilayah</span>
 <p class="simp">${simp}</p><p class="tech">${tech}</p>${extra}
 <details class="tech"><summary class="sm">Definisi dan satuan</summary><dl><dt>Definisi</dt><dd>${esc(XV[k][2])}</dd><dt>Satuan</dt><dd>% desa/kelurahan, distandardisasi di model</dd><dt>Kolom asli</dt><dd>${XV[k][1]}</dd><dt>Sumber</dt><dd>Podes 2025, ${XV[k][3]}</dd></dl></details></div>`}
$('fgrid').innerHTML=ORDER.map(fcard).join('');
const HOW={s:`<b>Cara membaca IRR</b><ul style="margin:6px 0 6px;padding-left:18px"><li><b>IRR lebih dari 1:</b> kenaikan variabel berkaitan dengan laju harapan desa yang melaporkan pencemaran air yang lebih tinggi.</li><li><b>IRR kurang dari 1:</b> kenaikan variabel berkaitan dengan laju harapan yang lebih rendah.</li><li><b>IRR sama dengan 1:</b> tidak ada perubahan laju harapan.</li></ul><span class="sm">Berlaku untuk kenaikan satu simpangan baku variabel, dengan variabel lain dianggap tetap. Angka yang ditampilkan adalah median IRR lokal dari 113 wilayah, jadi tidak selalu menggambarkan setiap kabupaten/kota. Ini keterkaitan statistik, bukan sebab-akibat.</span>`,t:`<b>Cara membaca (teknis):</b> IRR = exp(β) dari GWCOMPR dengan offset log(N). Semua X distandardisasi (rata-rata 0, simpangan baku 1), jadi IRR adalah rasio laju harapan untuk kenaikan 1 SD X, dengan X lain tetap. Nilai yang ditampilkan adalah median dari 113 estimasi lokal; jumlah wilayah signifikan memakai α = 5% tanpa koreksi pengujian berganda. Karena bandwidth q = 112 (lingkungan spasial luas), estimasi lokal cenderung mirip dan perlu ditafsirkan hati-hati. Keterkaitan, bukan efek kausal.`};
$('howread').innerHTML=HOW.s;
document.querySelectorAll('[data-x]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-x]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('fgrid').classList.toggle('mode-t',b.dataset.x=='t');$('howread').innerHTML=HOW[b.dataset.x]}));

/* top / bottom 10 */
let TK='pct',TO='top';
function top10(){const k=TK,rs=[...DATA].sort((a,b)=>TO=='top'?(b[k]-a[k]||b.pct-a.pct):(a[k]-b[k]||a.pct-b.pct)).slice(0,10),mx=Math.max(...DATA.map(r=>r[k]));
 $('t10t').textContent=`10 wilayah ${TO=='top'?'tertinggi':'terendah'} menurut ${k=='pct'?'persentase':'jumlah desa'} pelaporan`;
 $('top10').innerHTML=rs.map(r=>`<div class="bar" style="grid-template-columns:minmax(90px,150px) minmax(0,1fr) 62px;cursor:pointer" data-go="${r.slug}" title="${esc(r.nama)}: ${int(r.y)} dari ${int(r.n)} desa (${fmt(r.pct)}%)"><span>${esc(r.nama)}</span><i style="width:${Math.max(.5,r[k]/mx*100)}%;background:${k=='pct'?'var(--teal)':'var(--ocean)'}"></i><b>${k=='pct'?fmt(r.pct)+'%':int(r.y)}</b></div>`).join('');
 $('top10n').textContent=(k=='pct'?'Persentase desa/kelurahan yang melaporkan pencemaran air.':'Jumlah absolut desa/kelurahan yang melaporkan pencemaran air. Wilayah dengan banyak desa cenderung punya angka lebih besar.')+' Berdasarkan laporan Podes 2025, bukan ukuran kualitas air.'+(TO=='bot'?' Angka rendah belum tentu berarti air lebih bersih.':'')}
$('top10').addEventListener('click',e=>{const d=e.target.closest('[data-go]');if(d)location.hash='wilayah-'+d.dataset.go});
document.querySelectorAll('[data-r]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-r]').forEach(x=>x.setAttribute('aria-pressed',x==b));TK=b.dataset.r;top10()}));
document.querySelectorAll('[data-o]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-o]').forEach(x=>x.setAttribute('aria-pressed',x==b));TO=b.dataset.o;top10()}));top10();

/* table */
$('tp').insertAdjacentHTML('beforeend',PROVL.map(p=>`<option>${esc(p)}</option>`).join(''));
let sk='rr',sd=1,pg=0,RB='pct';const PS=15;
document.querySelectorAll('[data-rb]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-rb]').forEach(x=>x.setAttribute('aria-pressed',x==b));RB=b.dataset.rb;DATA.forEach(r=>r.rr=RB=='pct'?r.rk:r.rkY);sk='rr';sd=1;pg=0;tbl()}));
function tbl(){const t=$('tq').value.toLowerCase(),p=$('tp').value;
 const rs=DATA.filter(r=>r.nama.toLowerCase().includes(t)&&(!p||r.prov==p)).sort((a,b)=>{const x=a[sk],y=b[sk];return (typeof x=='string'?x.localeCompare(y,'id'):x-y)*sd});
 const np=Math.max(1,Math.ceil(rs.length/PS));pg=Math.min(pg,np-1);
 $('tbl').tBodies[0].innerHTML=rs.slice(pg*PS,pg*PS+PS).map(r=>`<tr class="click" tabindex="0" data-go="${r.slug}"><td>${r.rr}</td><td><b>${esc(r.nama)}</b>${r.rr<=10?'<span class="tag" style="background:#FBE3DC;color:#8A2E1C">10 teratas</span>':r.rr>103?'<span class="tag" style="background:var(--green);color:#1F5B3E">10 terbawah</span>':''}<br><span class="sm mut">${esc(r.prov)}</span></td><td><b>${fmt(r.pct)}%</b></td><td>${int(r.y)}</td><td>${int(r.n)}</td><td>${r.ly=='NS'?'<span class="mut">-</span>':`<span class="pill" style="background:${LC[r.ly][0]};color:${r.ly=='HH'?'#fff':'#17324D'}">${r.ly}</span>`}</td></tr>`).join('')||'<tr><td colspan="6" class="mut">Tidak ada wilayah yang cocok.</td></tr>';
 $('pgi').textContent=rs.length?`Menampilkan ${pg*PS+1} sampai ${Math.min(rs.length,pg*PS+PS)} dari ${rs.length} wilayah`:'';$('pgp').disabled=pg==0;$('pgn').disabled=pg>=np-1;
 document.querySelectorAll('#tbl th.s').forEach(th=>th.setAttribute('aria-sort',th.dataset.k==sk?(sd>0?'ascending':'descending'):'none'));}
$('tbl').tHead.addEventListener('click',e=>{const k=e.target.dataset.k;if(!k)return;sd=sk==k?-sd:(['pct','y','n'].includes(k)?-1:1);sk=k;pg=0;tbl()});
$('tbl').tBodies[0].addEventListener('click',e=>{const tr=e.target.closest('tr[data-go]');if(tr)location.hash='wilayah-'+tr.dataset.go});
$('tbl').tBodies[0].addEventListener('keydown',e=>{const tr=e.target.closest('tr[data-go]');if(tr&&e.key=='Enter')location.hash='wilayah-'+tr.dataset.go});
$('tq').addEventListener('input',()=>{pg=0;tbl()});$('tp').addEventListener('change',()=>{pg=0;tbl()});
$('pgp').addEventListener('click',()=>{pg--;tbl()});$('pgn').addEventListener('click',()=>{pg++;tbl()});tbl();

/* ---------- SPASIAL ---------- */
const grid=(pat)=>{const c=['#17324D','#CFE6DF'];let s='';for(let i=0;i<5;i++)for(let j=0;j<5;j++){const v=pat(i,j);s+=`<rect x="${j*14}" y="${i*14}" width="13" height="13" rx="2" fill="${v==2?'#E5EAED':c[v]}"/>`}return `<svg viewBox="0 0 70 70" width="88" height="88" aria-hidden="true">${s}</svg>`};
const rnd=[1,0,1,1,0,0,1,0,1,1,1,0,0,1,0,0,1,1,0,1,1,0,0,1,0];
$('acviz').innerHTML=[[grid((i,j)=>j<3?0:1),'Positif','Nilai mirip berkumpul. Moran\'s I di atas 0.'],[grid((i,j)=>(i+j)%2),'Negatif','Nilai tinggi dan rendah berselang-seling. Di bawah 0.'],[grid((i,j)=>rnd[i*5+j]),'Mendekati 0','Acak, tanpa pola ruang.']].map(f=>`<figure>${f[0]}<figcaption><b>${f[1]}</b>${f[2]}</figcaption></figure>`).join('');
const lisaList=(m,k)=>{const rs=DATA.filter(r=>r[k]!='NS');return `<table><tbody>${rs.map(r=>`<tr class="click" data-go="${r.slug}"><td><span class="sw" style="background:${LC[r[k]][0]};margin-right:6px;vertical-align:-2px"></span><b>${r[k]}</b></td><td>${esc(r.nama)}</td><td class="mut">${esc(r.prov)}</td><td>${fmt(r.pct)}%</td></tr>`).join('')}</tbody></table>`};
$('llY').innerHTML=lisaList(0,'ly');$('llR').innerHTML=lisaList(0,'lr');
['llY','llR'].forEach(id=>$(id).addEventListener('click',e=>{const tr=e.target.closest('tr[data-go]');if(tr)location.hash='wilayah-'+tr.dataset.go}));
const LDESC={HH:"Wilayah ini punya nilai tinggi dan tetangganya (8 terdekat) rata-rata juga tinggi. Menandai kantong nilai tinggi yang mengelompok.",LL:"Wilayah ini rendah dan tetangganya juga rendah. Menandai kantong nilai rendah yang mengelompok.",HL:"Wilayah ini tinggi, tetapi tetangganya rendah. Wilayah ini menonjol dibanding sekitarnya (pencilan spasial).",LH:"Wilayah ini rendah, tetapi tetangganya tinggi. Wilayah ini lebih rendah dibanding sekitarnya (pencilan spasial).",NS:"Tidak ada pola lokal yang signifikan pada α = 5%. Ini bukan berarti nilainya nol atau rendah."};
const LCnt=k=>Object.fromEntries(['HH','LL','HL','LH','NS'].map(c=>[c,DATA.filter(r=>r[k]==c).length]));
const cY=LCnt('ly'),cR=LCnt('lr');
const chips=c=>['HH','LL','HL','LH','NS'].map(x=>`<span class="pill" style="background:${c[x]?LC[x][0]:'#F3F6F8'};color:${c[x]?(x=='HH'||x=='LL'?'#fff':'#17324D'):'#7D8C97'}">${x} ${c[x]}</span>`).join('');
$('lcY').innerHTML=chips(cY);$('lcR').innerHTML=chips(cR);
$('lkey').innerHTML=['HH','LL','HL','LH','NS'].map(c=>`<button role="tab" aria-selected="false" data-lc="${c}"><span class="sw" style="background:${LC[c][0]}"></span>${c=='NS'?'Tidak signifikan':LC[c][1]}</button>`).join('');
function lexp(c){$('lkey').querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.lc==c));
 const ls=k=>{const rs=DATA.filter(r=>r[k]==c);return c=='NS'?`${rs.length} wilayah`:rs.length?rs.map(r=>`<a href="#wilayah-${r.slug}">${esc(r.nama)}</a>`).join(', '):'tidak ada'};
 $('lexp').innerHTML=`<b>${LC[c][1]}</b><p style="margin:4px 0 8px">${LDESC[c]}</p><div class="sm"><b>LISA respons:</b> ${ls('ly')}</div><div class="sm"><b>LISA residual baseline:</b> ${ls('lr')}</div>`}
$('lkey').addEventListener('click',e=>{const b=e.target.closest('button');b&&lexp(b.dataset.lc)});lexp('HH');
$('diag').innerHTML=[
["Overdispersi","Dispersi = 4,84","p = 3,5 × 10⁻¹²","Ada overdispersi","Menguji apakah ragam data lebih besar dari rata-ratanya. Hasilnya ya, sehingga regresi Poisson biasa kurang cocok. Uji kecocokan distribusi juga menolak Poisson (p < 0,0001) dan tidak menolak Negative Binomial (p = 0,117). Karena itu dicoba model count lain."],
["Breusch-Pagan","BP = 29,275 (df = 10)","p = 0,0011","Heteroskedastisitas","Uji Breusch-Pagan yang signifikan menunjukkan heteroskedastisitas, yaitu varians residual yang tidak konstan. Ini salah satu pertimbangan diagnostik untuk menilai kesesuaian model global. Pendekatan geographically weighted kemudian dipakai untuk mengeksplorasi kemungkinan variasi hubungan antarwilayah. Uji ini bukan bukti langsung heterogenitas spasial."],
["Moran's I","Respons: 0,0666 (p = 0,031)","Residual: -0,0074 (p = 0,486)","Respons signifikan, residual tidak","Laju desa tercemar punya autokorelasi spasial positif yang lemah. Residual model baseline tidak lagi mengelompok secara global, artinya pola spasial global sudah banyak terjelaskan oleh variabel X."],
["LISA","Respons: 7 dari 113 (6,2%)","Residual: 5 dari 113 (4,4%)","Dibaca terpisah","LISA mencari klaster di tiap wilayah. Pada residual, 5 wilayah (4,4%) signifikan, mendekati 5% yang bisa muncul secara kebetulan pada α = 5%. Dua hasil ini dibaca terpisah."]
].map(d=>`<div class="card"><h4>${d[0]}</h4><div class="v">${d[1]}</div><div class="sm"><b>${d[2]}</b></div><span class="dec n" style="margin-top:8px">${d[3]}</span><p class="mut">${d[4]}</p></div>`).join('');
const AG=[["COM-Poisson",838.67],["Negative Binomial 2",842.55],["Negative Binomial 1",844.95],["Generalized Poisson",845.27],["Poisson-Lognormal",847.42],["Poisson-Inverse Gaussian",847.57],["Beta-Binomial",851.04],["Binomial",1178.68]],AW=[["GWCOMPR",836.79],["GWNBR",842.70],["GWNBRg",845.38],["GWPR",964.20],["GW Binomial",994.51]];
const aLo=820,aHi=1180,ar=(r,win)=>`<div class="aicr" title="AICc ${fmt(r[1],2)}. Lebih kecil = kecocokan relatif lebih baik."><span>${r[0]}</span><i class="${win?'win':''}" style="width:${Math.max(2,(r[1]-aLo)/(aHi-aLo)*100)}%"></i><b>${fmt(r[1],2)}</b></div>`;
$('aic').innerHTML=`<div class="ch" style="margin-bottom:0"><div class="ic">${icon('chart',20)}</div><div><h3>AICc semua model</h3><p>Lebih kecil = kecocokan relatif lebih baik</p></div></div><div class="warn sm" style="margin:8px 0 4px"><b>Sumbu terpotong.</b> Batang dimulai dari AICc 820, bukan 0, supaya selisih kecil terlihat. Akibatnya selisih tampak lebih besar dari aslinya; baca juga angka AICc dan ΔAICc di tabel.</div><h4>Model global (baseline)</h4>${AG.map(r=>ar(r,0)).join('')}<h4>Model geographically weighted</h4>${AW.map(r=>ar(r,r[0]=='GWCOMPR')).join('')}<div class="aicr sm mut" style="margin-top:4px"><span></span><span style="display:flex;justify-content:space-between"><span>820 ⫽</span><span>1.000</span><span>1.180</span></span><span></span></div>`;
const BEST=836.79;
$('mtbl').innerHTML=`<thead><tr><th title="Nama model yang diestimasi">Model</th><th title="Global: satu set koefisien untuk semua wilayah. GW: koefisien lokal per wilayah">Kategori</th><th title="Akaike Information Criterion terkoreksi. Lebih kecil berarti kecocokan relatif lebih baik di antara model yang dibandingkan">AICc</th><th title="Selisih AICc terhadap model terbaik (GWCOMPR). Selisih kecil berarti kualitas relatif mirip">ΔAICc</th><th>Keterangan</th></tr></thead><tbody>${[...AG.map(r=>[...r,'Global']),...AW.map(r=>[...r,'Geographically weighted'])].sort((x,y)=>x[1]-y[1]).map(r=>`<tr class="${r[0]=='GWCOMPR'?'win':''}"><td>${r[0]}</td><td>${r[2]}</td><td>${fmt(r[1],2)}</td><td>${fmt(r[1]-BEST,2)}</td><td>${r[0]=='GWCOMPR'?'Model terpilih':r[0]=='COM-Poisson'?'Baseline global terbaik':''}</td></tr>`).join('')}</tbody>`;
let lmY=null,lmR=null;

/* ---------- EDUKASI ---------- */
$('eduopen').innerHTML=[["drop","Apa itu pencemaran air?","<p>Masuknya zat, makhluk hidup, atau energi ke dalam air sehingga kualitasnya turun dan air tidak lagi bisa dipakai sesuai fungsinya, misalnya untuk minum, mandi, irigasi, atau kehidupan ikan.</p>"],
["factory","Sumber yang umum","<ul><li>Limbah rumah tangga dan tinja dari septic tank yang tidak kedap</li><li>Sampah yang dibuang atau dibakar di dekat sungai</li><li>Limbah industri tanpa pengolahan</li><li>Limpasan pupuk dan pestisida dari lahan pertanian</li><li>Banjir yang membawa kotoran ke sumur dan sungai</li></ul>"],
["heart","Dampaknya","<ul><li>Kesehatan: diare, penyakit kulit, dan gangguan lain akibat air tercemar</li><li>Lingkungan: ikan mati dan rusaknya ekosistem sungai</li><li>Ekonomi: biaya air bersih dan pengobatan naik</li></ul>"],
["target","Kenapa pemantauan penting","<p>Pemantauan menunjukkan di mana masalah muncul dan apakah memburuk. Data laporan seperti Podes membantu melihat sebaran luas, lalu uji kualitas air dipakai untuk memastikan jenis dan kadar cemaran.</p>"],
["users","Peran masyarakat","<ul><li>Tidak membakar atau membuang sampah ke sungai</li><li>Menjaga jarak sumur minimal 10 meter dari tangki septik (SNI 2398:2017)</li><li>Mengolah air sebelum diminum</li><li>Mencatat dan melaporkan dugaan pencemaran</li></ul>"],
["alert","Cara melapor","<p>Catat lokasi, waktu, foto, dan ciri pencemaran. Laporkan ke SP4N-LAPOR! Kementerian Lingkungan Hidup, LAPOR! nasional, atau DLH kabupaten/kota. <a href='#lapor'>Buat teks laporan</a>.</p>"]].slice(2).map(e=>`<div class="card ec"><div class="eic">${icon(e[0],22)}</div><h3>${e[1]}</h3>${e[2]}</div>`).join('');
const CK=[["Air dari keran atau sumur",[["Keruh atau ada endapan",2],["Berwarna (kuning, coklat, hitam)",2],["Berbau anyir, busuk, atau seperti bahan kimia",3],["Berasa aneh (asin, logam, pahit)",2],["Berbusa atau ada lapisan minyak",3]]],["Sumber dan lingkungan",[["Sumur kurang dari 10 meter dari tangki septik",3],["Sumur tanpa bibir atau tutup",1],["Ada pabrik, peternakan, atau TPS dekat sumber air",2],["Sumur pernah terendam banjir",3]]],["Kesehatan keluarga",[["Anggota keluarga sering diare atau gatal setelah memakai air",3]]]];
let ch='',ci=0;CK.forEach(([h,it])=>{ch+=`<h4>${h}</h4>`;it.forEach(([t,w])=>{ch+=`<label><input type="checkbox" id="ck${ci++}" data-w="${w}"><span>${t}</span></label>`})});$('chk').innerHTML=ch;
function score(){const on=[...document.querySelectorAll('#chk input:checked')],s=sum(on.map(c=>+c.dataset.w)),t=on.map(c=>c.nextElementSibling.textContent),lv=s==0?0:s<=3?1:s<=7?2:3;
 const H=[["Belum ada tanda bahaya","Tetap olah air sebelum diminum. Air jernih belum tentu bebas kuman.","#2E7D5B"],["Perlu waspada","Ada tanda yang perlu diperhatikan. Olah air sebelum diminum dan perbaiki sumber risikonya.","#C48A12"],["Risiko tinggi","Sebaiknya jangan minum air ini tanpa pengolahan. Pertimbangkan sumber air lain untuk minum.","#D2642A"],["Risiko sangat tinggi","Hentikan pemakaian untuk minum dan masak. Minta pemeriksaan air ke Puskesmas.","#B3261E"]][lv];
 const rec=[];if(t.some(x=>/septik/.test(x)))rec.push('SNI 2398:2017 mensyaratkan jarak minimal 10 meter antara sumur dan tangki septik. Konsultasikan pemindahan.');if(t.some(x=>/bibir/.test(x)))rec.push('Buat bibir sumur dan tutup sumur agar air hujan dan kotoran tidak masuk.');if(t.some(x=>/banjir/.test(x)))rec.push('Kuras dan bersihkan sumur setelah banjir, lalu minta panduan desinfeksi ke Puskesmas.');if(t.some(x=>/minyak|kimia|pabrik/.test(x)))rec.push('Cemaran kimia tidak hilang dengan direbus. Dokumentasikan dan laporkan.');if(t.some(x=>/diare/.test(x)))rec.push('Periksakan anggota keluarga ke Puskesmas dan sebutkan sumber air yang dipakai.');if(lv>0)rec.push('Minta uji kualitas air ke Puskesmas atau laboratorium kesehatan daerah.');rec.push('Ikuti empat langkah mengolah air di bawah.');
 $('chkout').innerHTML=`<span class="pill" style="background:${H[2]};color:#fff">${H[0]}</span><div style="height:10px;background:var(--lblue);border-radius:5px;margin:12px 0;overflow:hidden"><i style="display:block;height:100%;width:${Math.min(100,s/12*100)}%;background:${H[2]}"></i></div><p style="margin:0 0 8px">${H[1]}</p><b class="sm">Saran</b><ol style="margin:6px 0 0;padding-left:20px;font-size:14px">${rec.map(x=>`<li>${x}</li>`).join('')}</ol><p class="src">${on.length} tanda dicentang. Panduan awal, bukan hasil laboratorium.</p>`}
$('chk').addEventListener('change',score);score();
$('lk').innerHTML=opts('');const dd=new Date(),z=n=>String(n).padStart(2,'0');$('lw').value=`${dd.getFullYear()}-${z(dd.getMonth()+1)}-${z(dd.getDate())}`;
function tpl(){const v=i=>$(i).value.trim(),w=v('lw')?new Date(v('lw')+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}):'(tanggal)';
 $('tpl').textContent=`Perihal: Laporan dugaan pencemaran air\n\nLokasi: ${v('ld')||'(desa/kelurahan, kecamatan)'}, ${v('lk')}\nWaktu terlihat: ${w}\nJenis: ${v('lj')}\nCiri yang terlihat: ${v('lc')||'(warna, bau, busa, dll.)'}\nDugaan sumber: ${v('ls')||'belum diketahui'}\n\nMohon pemeriksaan dan tindak lanjut. Foto/video dan titik lokasi terlampir.`}
['lk','ld','lj','lw','lc','ls'].forEach(i=>{$(i).addEventListener('input',tpl);$(i).addEventListener('change',tpl)});tpl();
$('cp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('tpl').textContent);$('cpm').textContent='Tersalin.'}catch(e){const r=document.createRange();r.selectNodeContents($('tpl'));getSelection().removeAllRanges();getSelection().addRange(r);$('cpm').textContent='Teks sudah diblok. Salin dengan Ctrl+C.'}});

/* ---------- DATA ---------- */
$('dict').tBodies[0].innerHTML=[["Y","Pencemaran_Air","Desa tercemar air","Jumlah desa/kelurahan yang melaporkan pencemaran air","desa","Podes 2025, Tabel 2.5"],["N","Jumlah_Desa","Jumlah desa/kelurahan","Jumlah seluruh desa/kelurahan, dipakai sebagai offset log(N)","desa","Podes 2025, Tabel 1.1"],...XK.map(k=>[k,XV[k][1],XN(k),XV[k][2],"% desa (100 × kolom / jumlah desa)","Podes 2025, "+XV[k][3]])].map(r=>`<tr>${r.map((c,i)=>`<td>${i==1?`<code>${esc(c)}</code>`:i==0?`<b>${c}</b>`:esc(c)}</td>`).join('')}</tr>`).join('');
$('refs').innerHTML=[["BPS Provinsi Jawa Barat. Statistik Potensi Desa Provinsi Jawa Barat 2025.","https://jabar.bps.go.id/en/publication/2025/12/30/b2685ac47b229eca03719350/statistik-potensi-desa-provinsi-jawa-barat-2025.html"],["BPS Provinsi Jawa Tengah. Statistik Potensi Desa Provinsi Jawa Tengah 2025.","https://jateng.bps.go.id/id/publication/2026/02/11/b3cd491df3566e882bc80ce1/statistik-potensi-desa-provinsi-jawa-tengah-2025.html"],["BPS Provinsi Jawa Timur. Statistik Potensi Desa Provinsi Jawa Timur 2025.","https://jatim.bps.go.id/en/publication/2025/12/10/3bd5528c9cd5667bf53f425a/statistik-potensi-desa-provinsi-jawa-timur-2025.html"],["BPS Provinsi DI Yogyakarta. Statistik Potensi Desa DI Yogyakarta 2025.","https://yogyakarta.bps.go.id/id/publication/2025/12/19/d8c0d81862caaa1821980d3a/statistik-potensi-desa-daerah-istimewa-yogyakarta-2025.html"],["BPS Provinsi Banten. Statistik Potensi Desa Provinsi Banten 2025.","https://banten.bps.go.id/id/publication/2025/12/31/44fa9d97c5ae7a3186fb3ac9/statistik-potensi-desa-provinsi-banten-2025.html"],["Batas administrasi kabupaten/kota Kemendagri 2020, repositori batas-administrasi-indonesia (untuk tampilan peta).","https://github.com/Alf-Anas/batas-administrasi-indonesia"],["Kanal pengaduan KLH/BPLH melalui SP4N-LAPOR!","https://kemenlh.lapor.go.id"]].map(r=>`<li style="margin:4px 0">${esc(r[0])} <a href="${r[1]}" target="_blank" rel="noopener">${esc(r[1].replace(/^https:\/\//,'').slice(0,60))}${r[1].length>68?'...':''}</a></li>`).join('');
$('csv').addEventListener('click',()=>{const h=['kabupaten_kota','provinsi','desa_tercemar_air','jumlah_desa','persen_tercemar',...XK.map(k=>k+'_persen'),'lisa_respons','lisa_residual'];
 const rows=DATA.map(r=>[r.nama,r.prov,r.y,r.n,r.pct.toFixed(2),...XK.map(k=>r[k]),r.ly,r.lr]);
 const csv=[h,...rows].map(a=>a.map(v=>/[",]/.test(v)?`"${String(v).replace(/"/g,'""')}"`:v).join(',')).join('\n');
 try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='tirtajawa_podes2025_113_wilayah.csv';document.body.appendChild(a);a.click();a.remove();$('csvm').textContent='File CSV dibuat. Jika tidak terunduh, buka website di browser biasa.'}catch(e){$('csvm').textContent='Unduhan diblokir di tampilan ini.'}});


/* ---------- TANYA TIRTAJAWA (rule-based, data-driven) ---------- */
const ALIAS=[];DATA.forEach(r=>{const l=r.nama.toLowerCase(),base=l.replace(/^(kab\.|kota) /,'');ALIAS.push([l,r,1]);if(l.startsWith('kab. '))ALIAS.push(['kabupaten '+base,r,1]);ALIAS.push([base,r,0])});
ALIAS.sort((x,y)=>y[0].length-x[0].length);
const KW={X1:/industri(?! ?sentra)|berbasis industri|x1\b/,X2:/tepi laut|pesisir|pantai|x2\b/,X3:/sentra|x3\b/,X4:/daur ulang|pengolahan sampah|x4\b/,X5:/pupuk|pestisida|x5\b/,X6:/hutan|deforestasi|x6\b/,X7:/sampah|bakar|x7\b/,X8:/pabrik|x8\b/,X9:/banjir|x9\b/,X10:/pohon|mangrove|x10\b/};
function findRegions(q){let t=' '+q+' ';const found=[],amb=[];
 for(const [al,r,full] of ALIAS){const re=new RegExp('(^|[^a-z])'+al.replace(/[.]/g,'\\.')+'(?=[^a-z]|$)');if(re.test(t)){
  if(full){if(!found.includes(r)){r._p=(' '+q+' ').search(re);found.push(r)}t=t.replace(re,'$1 ')}else{const all=ALIAS.filter(x=>x[0]==al).map(x=>x[1]);if(all.length>1){if(!amb.some(g=>g[0]==al))amb.push([al,all]);t=t.replace(re,'$1 ')}else if(!found.includes(r)){r._p=(' '+q+' ').search(re);found.push(r);t=t.replace(re,'$1 ')}}}}
 found.sort((x,y)=>x._p-y._p);return {found,amb}}
const LINK=r=>`<a href="#wilayah-${r.slug}">${esc(r.nama)}</a>`;
function factorAns(k){const [v,s]=IRR[k];return `<p><b>${k}: ${esc(XN(k))}</b>. ${esc(XV[k][2])} (Podes 2025, ${XV[k][3]}).</p><p>Median IRR lokal ${fmt(v,3)}, signifikan di ${s} dari 113 wilayah. ${s==0?'Tidak ditemukan keterkaitan yang signifikan di wilayah mana pun.':`Artinya, kenaikan 1 simpangan baku ${k} (sekitar ${fmt(SD[k])} poin persen) berkaitan dengan laju harapan desa yang melaporkan pencemaran air sekitar ${fmt(Math.abs(v-1)*100)}% ${v>1?'lebih tinggi':'lebih rendah'}, dengan variabel lain tetap.`} Ini keterkaitan, bukan sebab-akibat.</p>${k=='X5'?'<p class="sm">Arah X5 kemungkinan karena X5 menandai wilayah agraris yang lebih sedikit industri dan permukiman padat, bukan karena pupuk mencegah pencemaran.</p>':''}`}
const DOC=[
[/moran/,()=>`<p>Moran's I global untuk laju desa tercemar adalah <b>0,0666 (p = 0,031)</b>, dengan pembobot 8 tetangga terdekat. Nilainya positif dan signifikan tapi kecil: wilayah bertetangga cenderung mirip, tetapi pola pengelompokannya lemah. Pada residual model baseline, Moran's I = -0,0074 (p = 0,486), tidak signifikan.</p><p><a href="#spasial">Lihat analisis spasial</a></p>`],
[/breusch|\bbp\b|heteros/,()=>`<p>Uji Breusch-Pagan pada model baseline: <b>BP = 29,275, df = 10, p = 0,0011</b>. Hasil ini menunjukkan heteroskedastisitas (varians residual tidak konstan). Ini salah satu pertimbangan diagnostik untuk menilai model global, bukan bukti langsung heterogenitas spasial. Model geographically weighted kemudian dipakai untuk mengeksplorasi kemungkinan variasi hubungan antarwilayah.</p>`],
[/bandwidth|\bq ?= ?112|\bq\b/,()=>`<p>Bandwidth GWCOMPR adalah <b>q = 112</b> tetangga dari 113 wilayah (kernel adaptive bisquare). Artinya lingkungan spasial tiap estimasi lokal sangat luas. Variasi hubungan antarwilayah tetap bisa ada, tetapi cenderung halus, jadi koefisien lokal perlu ditafsirkan hati-hati.</p>`],
[/aicc|model terbaik|model apa|gwcompr|pemilihan model/,()=>`<p>Model dipilih dengan AICc terkecil. Model terpilih adalah <b>GWCOMPR (AICc 836,79)</b>, sedikit lebih kecil dari model global terbaik COM-Poisson (838,67). Pseudo-R² GWCOMPR 0,794.</p><p><a href="#spasial">Lihat perbandingan semua model</a></p>`],
[/overdispers|dispersi|poisson/,()=>`<p>Data menunjukkan overdispersi: <b>dispersi 4,84 (p = 3,5 × 10⁻¹²)</b>. Ragam lebih besar dari rata-rata, sehingga regresi Poisson biasa kurang cocok dan dicoba model count lain seperti Negative Binomial dan COM-Poisson.</p>`],
[/aman|layak|minum|bersih|kualitas air/,()=>`<p>TirtaJawa tidak bisa menyatakan air di suatu wilayah aman atau tidak. Data Podes adalah <b>laporan aparat desa</b>, bukan uji kualitas air. Untuk memastikan, minta pemeriksaan ke Puskesmas atau laboratorium kesehatan daerah.</p><p><a href="#edukasi">Cek tanda air tidak aman dan cara mengolah air</a></p>`],
[/lapor|pengaduan|mengadu/,()=>`<p>Dugaan pencemaran bisa dilaporkan ke SP4N-LAPOR! Kementerian Lingkungan Hidup (kemenlh.lapor.go.id), LAPOR! nasional (lapor.go.id), atau DLH kabupaten/kota. <a href="#lapor">Buat teks laporan</a>.</p>`],
[/podes|sumber data|data dari mana/,()=>`<p>Data berasal dari BPS, Statistik Potensi Desa (Podes) 2025 untuk Jawa Barat, Jawa Tengah, Jawa Timur, Banten, dan DI Yogyakarta: 113 kabupaten/kota, ${int(N)} desa/kelurahan. DKI Jakarta tidak termasuk.</p><p><a href="#data">Lihat data & metode</a></p>`]];
function answer(raw){const q=raw.toLowerCase().replace(/kabupaten /g,'kab. ').replace(/\bkab /g,'kab. ').trim();if(!q)return '';
 const {found,amb}=findRegions(q),why=/kenapa|mengapa|apa penyebab|kok/.test(q);
 const lc=(q.match(/\b(hh|ll|hl|lh)\b/)||[])[1]||(/high-high|tinggi-tinggi/.test(q)?'hh':/low-low|rendah-rendah/.test(q)?'ll':/high-low|tinggi-rendah/.test(q)?'hl':/low-high|rendah-tinggi/.test(q)?'lh':null);
 if(amb.length&&!found.length)return `<p>Nama "${esc(amb[0][0])}" ada lebih dari satu: ${amb[0][1].map(LINK).join(' atau ')}. Tulis lengkap dengan "Kab." atau "Kota".</p>`;
 if(lc){const c=lc.toUpperCase();return `<p><b>${LC[c][1]}</b>: ${LDESC[c]}</p><p class="sm">LISA respons: ${DATA.filter(r=>r.ly==c).map(LINK).join(', ')||'tidak ada'}.<br>LISA residual baseline: ${DATA.filter(r=>r.lr==c).map(LINK).join(', ')||'tidak ada'}.</p>`}
 if(/\birr\b/.test(q)&&!found.length){const xk=Object.keys(KW).find(k=>KW[k].test(q));if(xk)return factorAns(xk);const m=q.match(/(\d+[.,]\d+)/);
  if(m){const v=parseFloat(m[1].replace(',','.'));const known=Object.entries(IRR).find(([k,x])=>Math.abs(x[0]-v)<.0006);
   return `<p>IRR ${fmt(v,3)} berarti kenaikan 1 simpangan baku variabel berkaitan dengan laju harapan desa yang melaporkan pencemaran air sekitar <b>${fmt(Math.abs(v-1)*100)}% ${v>1?'lebih tinggi':v<1?'lebih rendah':'tanpa perubahan'}</b>, dengan variabel lain tetap. Ini keterkaitan, bukan sebab-akibat.</p>${known?`<p class="sm">Nilai ini sama dengan median IRR lokal <b>${known[0]} (${esc(XN(known[0]))})</b>, signifikan di ${known[1][1]} dari 113 wilayah.</p>`:''}`}
  return HOW.s}
 if(found.length>=2){const [a,b]=found;return `<p class="sm mut">Membandingkan ${LINK(a)} dan ${LINK(b)}:</p>${cmpText(a,b).map(x=>`<p>${x}</p>`).join('')}<p><a href="#bandingkan" data-cmp="${esc(a.nama)}|${esc(b.nama)}">Buka perbandingan lengkap</a></p>`}
 if(found.length==1){const r=found[0],xk=Object.keys(KW).find(k=>KW[k].test(q));
  let s=narrative(r).map(p=>`<p>${p}</p>`).join('');
  if(xk)s=`<p>${esc(XN(xk))} di ${esc(r.nama)}: <b>${fmt(r[xk])}% desa</b> (median 113 wilayah ${fmt(MED[xk])}%).</p>`+factorAns(xk)+`<p><a href="#wilayah-${r.slug}">Profil ${esc(r.nama)}</a></p>`;
  else if(/aman|layak|minum|bersih/.test(q))s=`<p>Di ${esc(r.nama)}, ${int(r.y)} dari ${int(r.n)} desa/kelurahan (${fmt(r.pct)}%) melaporkan pencemaran air pada Podes 2025.</p>`+DOC.find(d=>d[0].test('aman'))[1]()+`<p><a href="#wilayah-${r.slug}">Profil ${esc(r.nama)}</a></p>`;
  else{if(why)s=`<p class="sm mut">Data tidak bisa menunjukkan penyebab pasti. Yang bisa dilihat adalah karakteristik wilayah yang menyertai dan keterkaitan dari model.</p>`+s;s+=`<p><a href="#wilayah-${r.slug}">Buka profil lengkap ${esc(r.nama)}</a></p>`}
  return s}
 const xk=Object.keys(KW).find(k=>KW[k].test(q));if(xk)return factorAns(xk);
 for(const [re,f] of DOC)if(re.test(q))return f();
 if(/lisa|klaster|cluster/.test(q))return `<p>LISA mencari pola lokal. Kategori: HH (tinggi dikelilingi tinggi), LL (rendah dikelilingi rendah), HL (tinggi dikelilingi rendah), LH (rendah dikelilingi tinggi), dan tidak signifikan. LISA respons: 7 dari 113 wilayah signifikan; LISA residual baseline: 5 dari 113.</p><p><a href="#spasial">Lihat peta LISA</a></p>`;
 if(/tertinggi|paling tinggi|terbanyak/.test(q)){const r=byPct[0],ry=[...DATA].sort((a,b)=>b.y-a.y)[0];return `<p>Persentase tertinggi: ${LINK(r)} (${fmt(r.pct)}%). Jumlah desa melaporkan terbanyak: ${LINK(ry)} (${int(ry.y)} desa). Ini berdasarkan laporan Podes, bukan ukuran kualitas air.</p>`}
 if(/terendah|paling rendah/.test(q)){const rs=DATA.filter(r=>r.y==0);return `<p>${rs.length} wilayah tidak punya desa yang melaporkan pencemaran air: ${rs.map(LINK).join(', ')}. Ini belum tentu berarti airnya lebih bersih.</p>`}
 return `<p>Maaf, pertanyaan ini belum bisa dijawab dari data TirtaJawa. Coba tanyakan nama kabupaten/kota, perbandingan dua wilayah, arti kategori LISA (HH, LL, HL, LH), arti nilai IRR, atau istilah seperti Moran's I, Breusch-Pagan, bandwidth, dan AICc.</p>`}
const ASKX=['Kenapa Kota Pekalongan tinggi?','Bandingkan Kota Semarang dan Kota Surakarta','Apa arti klaster High-High?','Apa arti IRR 1,293?','Apa itu Breusch-Pagan?','Apakah air di Kab. Bekasi aman?'];
$('askx').innerHTML=ASKX.map(x=>`<button type="button" data-q="${esc(x)}">${esc(x)}</button>`).join('');
function ask(t,shown){$('askq').value=shown||t;$('aska').innerHTML=`<div class="q">${esc(shown||t)}</div>`+answer(t)}
$('askf').addEventListener('submit',e=>{e.preventDefault();const v=$('askq').value.trim();if(v)ask(window.TJ_I18N?TJ_I18N.q(v):v,v)});
$('askx').addEventListener('click',e=>{const b=e.target.closest('button');if(b)ask(b.dataset.q,b.textContent)});
$('aska').addEventListener('click',e=>{const l=e.target.closest('[data-cmp]');if(l)CMP=l.dataset.cmp.split('|')});

/* ---------- methodology flow (follows Flowchart_Analisis.pdf) ---------- */
const MF=[
 {g:'Data',n:[
  {id:'1',t:'Kumpulkan data',s:'Podes 2025, 113 kab/kota',d:{k:'Langkah 1',h:'Kumpulkan data mentah',p:'Data Statistik Potensi Desa (Podes) 2025 BPS dari Jawa Barat, Jawa Tengah, Jawa Timur, Banten, dan DI Yogyakarta, dengan unit kabupaten/kota.',rows:[['Jumlah observasi','113 kab/kota'],['Variabel respons (Y)','Jumlah desa/kelurahan tercemar air'],['Offset','log(jumlah desa/kelurahan)'],['Prediktor','X1 sampai X10, % desa']]}},
  {id:'2',t:'Cek kualitas data',s:'NA, duplikat, noise, outlier',d:{k:'Langkah 2',h:'Cek kualitas data',p:'Pemeriksaan data kosong, duplikat nama wilayah, noise (persentase di luar 0–100, Y negatif atau bukan bilangan bulat, Y lebih besar dari jumlah desa), dan outlier dengan metode IQR.',rows:[['Data kosong (NA)','0'],['Duplikat','0'],['Noise','0'],['Outlier (IQR)','49 titik di 41 wilayah']],dec:'Data bersih. Outlier dipertahankan karena merupakan data resmi BPS, bukan kesalahan input.'}},
  {id:'3',t:'Standardisasi X',s:'z-score',d:{k:'Langkah 3',h:'Standardisasi prediktor',p:'X1 sampai X10 diubah menjadi z-score (rata-rata 0, simpangan baku 1), sehingga koefisien dibaca sebagai pengaruh kenaikan 1 simpangan baku X dan antarvariabel bisa dibandingkan.',rows:[['Rata-rata setelah standardisasi','0'],['Simpangan baku','1']]}}]},
 {g:'Eksplorasi',n:[
  {id:'4',t:'Efek spasial Y',s:"Moran's I, LISA",d:{k:'Langkah 4',h:'Uji efek spasial pada Y',h0:'Tidak ada autokorelasi spasial pada laju desa tercemar air.',h1:'Ada autokorelasi spasial positif.',tests:[["EBI Moran's I","0,0853","0,0245","r"],["Moran's I global (laju)","0,0666","0,031","r"],["LISA (lokal)","7 dari 113 signifikan","< 0,05","i"]],dec:'Tolak H0: wilayah yang bertetangga cenderung punya laju yang mirip. LISA: 1 klaster High-High (Kota Depok) dan 6 Low-High.',crit:'Tolak H0 jika p-value < 0,05. Pembobot: 8 tetangga terdekat (KNN).'}},
  {id:'5',t:'Distribusi Y',s:'GoF Poisson vs NB',d:{k:'Langkah 5',h:'Uji distribusi Y',h0:'Y berdistribusi Poisson (atau Negative Binomial).',h1:'Y tidak berdistribusi Poisson (atau Negative Binomial).',tests:[['Goodness of fit Poisson','chi-square','< 0,0001','r'],['Goodness of fit Negative Binomial','chi-square','0,1171','a']],dec:'Y tidak berdistribusi Poisson tetapi sesuai dengan Negative Binomial. Indikasi awal overdispersi.',crit:'Tolak H0 jika p-value < 0,05.'}},
  {id:'6',t:'Multikolinearitas',s:'VIF maks 2,51',d:{k:'Langkah 6',h:'Cek multikolinearitas',h0:'Tidak ada multikolinearitas serius (semua VIF < 10).',h1:'Minimal satu VIF ≥ 10.',tests:[['VIF maksimum (X5)','2,51','—','a']],dec:'Semua VIF < 10, sehingga seluruh 10 variabel X dipakai tanpa ada yang dihapus.',crit:'Tolak H0 jika ada VIF ≥ 10.'}}]},
 {g:'Overdispersi',n:[
  {id:'7',t:'Regresi Poisson',s:'Uji LRT',d:{k:'Langkah 7',h:'Regresi Poisson dengan offset',h0:'Semua koefisien = 0.',h1:'Minimal satu koefisien ≠ 0.',tests:[['Likelihood ratio test','Deviance 719,37 (df 10)','< 0,0001','r']],dec:'Tolak H0: prediktor secara simultan berpengaruh. Hasil ini perlu dicek karena Poisson mengasumsikan varians = rata-rata.',crit:'Tolak H0 jika p-value < 0,05.'}},
  {id:'8',c:'d',t:'Overdispersi?',s:'Dispersi 4,84',d:{k:'Langkah 8 · Titik keputusan',h:'Uji overdispersi',h0:'Tidak ada overdispersi (Var(Y) = rata-rata).',h1:'Terjadi overdispersi (Var(Y) > rata-rata).',tests:[['Uji Cameron-Trivedi (dispersiontest)','z = 6,857; dispersi = 4,84','< 0,0001','r']],dec:'Tolak H0: varians sekitar 4,8 kali rata-rata. Lanjut ke model yang menangani overdispersi.',alt:'Cabang lain: jika tidak overdispersi, regresi Poisson sudah cukup dan analisis berhenti.',crit:'Tolak H0 jika p-value < 0,05.'}}]},
 {g:'Model global',n:[
  {id:'9',t:'Estimasi 8 model',s:'Alternatif overdispersi',d:{k:'Langkah 9',h:'Estimasi 8 model alternatif',p:'Semua model memakai offset log(jumlah desa).',rows:[['Negative Binomial','NB1 dan NB2'],['Generalized Poisson','GP'],['Conway-Maxwell-Poisson','COM-Poisson'],['Poisson-Inverse Gaussian','PIG'],['Poisson-Lognormal','PLN'],['Berbasis proporsi','Binomial dan Beta-binomial']]}},
  {id:'10',t:'Urutkan AICc',s:'Makin kecil makin baik',d:{k:'Langkah 10',h:'Urutkan model dengan AICc',p:'AICc mengoreksi AIC untuk ukuran sampel kecil. Model dengan AICc terkecil paling seimbang antara kecocokan dan kesederhanaan.',rows:[['COM-Poisson','838,67'],['NB2','842,55'],['NB1','844,95'],['Generalized Poisson','845,27'],['Poisson-Lognormal','847,42'],['Poisson-Inverse Gaussian','847,57'],['Beta-binomial','851,04'],['Binomial','1.178,68']]}},
  {id:'11',c:'ok',t:'Baseline: COM-Poisson',s:'AICc 838,67',d:{k:'Langkah 11',h:'Pilih baseline: COM-Poisson',p:'COM-Poisson memiliki AICc terkecil di antara model global dan dipakai sebagai baseline untuk uji spasial.',rows:[['AICc','838,67'],['Parameter dispersi','6,17'],['Signifikan (p < 0,05)','X1, X2, X5, X7, X9']],dec:'Baseline global terbaik: COM-Poisson.'}}]},
 {g:'Uji spasial',n:[
  {id:'S',c:'d',t:'Uji spasial baseline',s:'BP, Moran, LISA residual',d:{k:'Titik keputusan',h:'Uji efek spasial pada model baseline',h0:'BP: varians sama di semua lokasi. Moran/LISA: residual tidak berautokorelasi spasial.',h1:'BP: varians berbeda antarlokasi. Moran/LISA: ada autokorelasi spasial.',tests:[['Breusch-Pagan, bptest(model)','BP = 29,28 (df 10)','0,0011','r'],["Moran's I residual",'I = −0,007','0,486','a'],['LISA residual','5 dari 113 signifikan','< 0,05','i']],dec:'BP signifikan, sehingga terdapat heterogenitas spasial dan analisis dilanjutkan ke model GW. Residual tidak berautokorelasi spasial.',alt:'Cabang lain: jika BP tidak signifikan, COM-Poisson global sudah cukup.',crit:'Tolak H0 jika p-value < 0,05.'}}]},
 {g:'Model final',n:[
  {id:'12',t:'Estimasi 5 model GW',s:'Kernel adaptive bisquare',d:{k:'Langkah 12',h:'Estimasi model spasial (GW)',p:'Setiap wilayah punya koefisien sendiri, diestimasi dengan bobot tetangga (kernel adaptive bisquare). Bandwidth dipilih dengan AICc terkecil.',rows:[['GWCOMPR','Usulan, COM-Poisson lokal'],['GWNBR','NB lokal, theta lokal'],['GWNBRg','NB lokal, theta global'],['GWPR','Poisson lokal'],['GW Binomial','Binomial lokal'],['Bandwidth GWCOMPR','q = 112 tetangga']]}},
  {id:'13',c:'ok',t:'Bandingkan AICc GW',s:'Final: GWCOMPR',d:{k:'Langkah 13',h:'Bandingkan model GW dengan AICc',p:'Model GW dengan AICc terkecil dipilih sebagai model final.',rows:[['GWCOMPR','836,79'],['GWNBR','842,70'],['GWNBRg','845,38'],['GWPR','964,20'],['GW Binomial','994,51']],dec:'Model final: GWCOMPR (AICc 836,79), sedikit lebih kecil dari baseline COM-Poisson (838,67).'}},
  {id:'14',t:'Interpretasi',s:'IRR lokal',d:{k:'Langkah 14',h:'Interpretasi model final',p:'IRR = exp(koefisien), yaitu perubahan laju desa tercemar air jika X naik 1 simpangan baku. Dirangkum dengan median IRR lokal dan jumlah wilayah yang signifikan.',rows:[['X7 Sampah ilegal','IRR 1,293, signifikan di 113 wilayah'],['X1 Desa berbasis industri','IRR 1,231, signifikan di 113 wilayah'],['X5 Pupuk kimia naik','IRR 0,714, signifikan di 81 wilayah'],['Pseudo-R²','0,794']]}}]}
];
const MFN=Object.fromEntries(MF.flatMap(g=>g.n).map(x=>[x.id,x]));
if($('mflow'))$('mflow').innerHTML=MF.map(g=>`<div class="mrow"><b>${esc(g.g)}</b><div class="mnodes">${g.n.map((x,i)=>`${i?'<span class="ar" aria-hidden="true">→</span>':''}<button type="button" class="mn ${x.c||''}" data-m="${x.id}" aria-pressed="false"><em>${x.c=='d'?'<s>?</s>':esc(x.id)}</em><span>${esc(x.t)}<small>${esc(x.s)}</small></span></button>`).join('')}</div></div>`).join('');
function mShow(id){const x=MFN[id],d=x.d;
 document.querySelectorAll('#fd [data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m==id));
 let h=`<button type="button" class="pop-x" aria-label="Tutup">×</button><span class="k">${esc(d.k)}</span><h3>${esc(d.h)}</h3>`;
 if(d.p)h+=`<p class="sm mut" style="margin:6px 0 10px">${esc(d.p)}</p>`;
 if(d.h0)h+=`<div class="hyp"><b>H0</b><span>${esc(d.h0)}</span><b>H1</b><span>${esc(d.h1)}</span></div>`;
 if(d.tests)h+=`<div class="scroll"><table><thead><tr><th>Uji</th><th>Statistik</th><th>p-value</th><th>Keputusan</th></tr></thead><tbody>${d.tests.map(t=>`<tr><td>${esc(t[0])}</td><td>${esc(t[1])}</td><td>${esc(t[2])}</td><td class="tg ${t[3]=='r'?'r':t[3]=='a'?'a':''}">${t[3]=='r'?'Tolak H0':t[3]=='a'?'Gagal tolak H0':'Lihat rincian'}</td></tr>`).join('')}</tbody></table></div>`;
 if(d.rows)h+=`<div class="scroll"><table><tbody>${d.rows.map(r=>`<tr><td>${esc(r[0])}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</tbody></table></div>`;
 if(d.crit)h+=`<p class="sm mut" style="margin:10px 0 0">Kriteria: ${esc(d.crit)}</p>`;
 if(d.dec)h+=`<div class="dec"><b>Keputusan:</b> ${esc(d.dec)}</div>`;
 if(d.alt)h+=`<p class="alt">${esc(d.alt)}</p>`;
 $('mdet').innerHTML=h}
/* step details float next to the box: hover or focus to peek, click or tap to keep it open */
(function(){const fd=$('fd'),pop=$('mdet');let pinned=null,cur=null,hideT;
 function place(){if(!cur||pop.hidden)return;if(innerWidth<760){pop.classList.add('sheet');pop.style.left=pop.style.top=pop.style.width='';return}
  pop.classList.remove('sheet');const r=cur.getBoundingClientRect(),pw=Math.min(540,innerWidth-32);pop.style.width=pw+'px';
  pop.style.left=Math.min(Math.max(16,r.left+r.width/2-pw/2),innerWidth-pw-16)+'px';
  const ph=pop.offsetHeight;let top=r.bottom+12;if(top+ph>innerHeight-12)top=r.top-ph-12;if(top<80)top=Math.max(80,Math.min(r.bottom+12,innerHeight-ph-12));pop.style.top=top+'px'}
 function open(el){clearTimeout(hideT);if(cur!==el){cur=el;mShow(el.dataset.m)}pop.hidden=false;place()}
 function close(){pop.hidden=true;pinned=cur=null;fd.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed','false'))}
 fd.addEventListener('mouseover',e=>{const b=e.target.closest('[data-m]');if(b&&!pinned)open(b)});
 fd.addEventListener('mouseout',e=>{const b=e.target.closest('[data-m]');if(b&&!pinned&&!b.contains(e.relatedTarget))hideT=setTimeout(close,220)});
 fd.addEventListener('focusin',e=>{const b=e.target.closest('[data-m]');if(b&&!pinned)open(b)});
 fd.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;if(pinned===b){close();return}pinned=b;open(b)});
 pop.addEventListener('mouseenter',()=>clearTimeout(hideT));
 pop.addEventListener('mouseleave',()=>{if(!pinned)hideT=setTimeout(close,220)});
 pop.addEventListener('click',e=>{if(e.target.closest('.pop-x'))close()});
 document.addEventListener('click',e=>{if(!pop.hidden&&!e.target.closest('#mdet')&&!e.target.closest('#fd [data-m]'))close()});
 document.addEventListener('keydown',e=>{if(e.key=='Escape'&&!pop.hidden){const c=cur;close();c&&c.focus()}});
 addEventListener('scroll',place,{passive:true});addEventListener('resize',place);addEventListener('hashchange',close);
})();

/* ---------- background page ---------- */
(function(){const ps=PROVS.map(p=>{const s=DATA.filter(r=>r.prov==p),y=sum(s.map(r=>r.y)),n=sum(s.map(r=>r.n));return{p,k:s.length,y,n,pct:100*y/n}}).sort((a,b)=>b.pct-a.pct);
 const mx=Math.max(...ps.map(x=>x.pct));
 $('lbbars').innerHTML=ps.map(x=>`<div class="bar"><span>${esc(x.p)}</span><i style="width:${(x.pct/mx*100).toFixed(1)}%;background:var(--ocean)"></i><b>${fmt(x.pct)}%</b></div>`).join('');
 $('lbprov').textContent=`Persentase desa yang melaporkan berkisar dari ${fmt(ps[ps.length-1].pct)}% (${ps[ps.length-1].p}) sampai ${fmt(ps[0].pct)}% (${ps[0].p}), dan antarkabupaten/kota dari 0% sampai ${fmt(Math.max(...DATA.map(r=>r.pct)))}%.`;
 const top=[...DATA].sort((a,b)=>b.pct-a.pct).slice(0,5);
 $('lbtop').innerHTML=`<table><thead><tr><th>Wilayah</th><th>Desa tercemar</th><th>%</th></tr></thead><tbody>${top.map(r=>`<tr><td><a href="#wilayah-${r.slug}">${esc(r.nama)}</a><br><span class="sm mut">${esc(r.prov)}</span></td><td>${int(r.y)} dari ${int(r.n)}</td><td><b>${fmt(r.pct)}%</b></td></tr>`).join('')}</tbody></table>`;
 window.__TJ_PS=ps;window.__TJ_TOP=top})();

/* ---------- story mode ---------- */
(function(){const ps=window.__TJ_PS,top=window.__TJ_TOP;
 const Y=sum(DATA.map(r=>r.y)),N=sum(DATA.map(r=>r.n)),filled=Math.round(100*Y/N*2);
 const SC=[
  ()=>`<b style="font-size:15px">Jenis pencemaran yang dilaporkan desa, Indonesia 2025</b>${[['Air',8112,'var(--hi)'],['Udara',4954,'var(--ocean)'],['Tanah',1242,'var(--ocean)']].map(x=>`<div class="sv-bar"><span>${x[0]}</span><i style="width:${(x[1]/8112*100).toFixed(1)}%;background:${x[2]}"></i><b>${int(x[1])}</b></div>`).join('')}<div class="sv-pair"><div><b>48,3%</b>desa tercemar air menyebut pabrik atau kegiatan usaha sebagai sumbernya</div><div><b>43,0%</b>menyebut limbah rumah tangga</div></div><p class="sv-cap">Jumlah desa. Sumber: BPS, Statistik Potensi Desa Indonesia 2025; Databoks.</p>`,
  ()=>`<div class="sv-big">63,7%</div><div class="sv-sub">rumah tangga di Indonesia meminum air yang belum memenuhi syarat aman (2025)</div><div class="sv-u" role="img" aria-label="63,7 persen rumah tangga">${Array.from({length:100},(_,i)=>`<i class="${i<64?'b':''}"></i>`).join('')}</div><p class="sv-cap" style="margin-top:6px">Setiap titik = 1% rumah tangga. Coklat = air minum belum memenuhi syarat. Sumber: Kemenkes, SKAMRT 2025.</p><div class="sv-pair"><div><b>2,1 miliar</b>orang di dunia tanpa air minum yang dikelola aman (WHO dan UNICEF)</div><div><b>&gt;60%</b>sungai di Indonesia tercemar (KLH, 2025)</div></div>`,
  ()=>`<b style="font-size:15px">Porsi lima provinsi studi terhadap Indonesia</b>${[['Desa/kelurahan',29.7,'var(--ocean)'],['Desa tercemar air',34.6,'var(--hi)']].map(x=>`<div class="sv-bar"><span>${x[0]}</span><i style="width:${(x[1]/40*100).toFixed(1)}%;background:${x[2]}"></i><b>${fmt(x[1])}%</b></div>`).join('')}<div class="sv-pair"><div><b>55,65%</b>penduduk Indonesia tinggal di Pulau Jawa (158,41 juta orang)</div><div><b>6 dari 10</b>provinsi dengan kualitas air sungai terendah ada di Jawa</div></div><p class="sv-cap">Sumber: BPS, Podes 2025; BPS, SUPAS 2025; KLH, 2025.</p>`,
  ()=>{const R=[
   ['cilamaya','Sungai Cilamaya','Subang, Purwakarta, Karawang','Menghitam lagi pada 2026',['Air berwarna hitam pekat sejak pertengahan Juni 2026, sekitar 25 km dari total panjang sungai 97 km.','Diduga dari limbah industri di hulu, di Purwakarta dan Subang. Kejadian serupa terjadi pada 2025.','Airnya mengalir ke irigasi sawah, sehingga petani di Karawang ikut terdampak.'],'detikJabar, 6 Juli 2026','https://www.detik.com/jabar/berita/d-8562284/sungai-cilamaya-karawang-menghitam-lagi',['TribunJabar, 2018','https://jabar.tribunnews.com/2018/09/10/sungai-cilamaya-hitam-dan-bau-warga-di-karawang-dan-subang-berharap-ridwan-kamil-mengatasinya']],
   ['cileungsi','Sungai Cileungsi dan Kali Bekasi','Kabupaten Bogor, Kota dan Kabupaten Bekasi','Melampaui baku mutu, 2026',['DLH Kota Bekasi menemukan TSS, BOD, logam berat, dan bakteri fecal coliform di atas baku mutu.','Air hitam berbusa dan ikan mati terlihat di Curug Parigi, Bantargebang (Agustus 2026).','Sekitar 2,4 juta orang tinggal di daerah aliran sungainya (Republika, 2015).'],'detikNews, 6 Agustus 2026','https://news.detik.com/foto-news/d-8606081/sungai-cileungsi-tercemar-air-bekasi-menghitam-dan-berbusa',['ANTARA FOTO/Darryl Ramadhan, lewat detikNews','https://news.detik.com/foto-news/d-8606081/sungai-cileungsi-tercemar-air-bekasi-menghitam-dan-berbusa']],
   ['cimanuk','Sungai Cimanuk','Garut, Sumedang, Majalengka, Indramayu','Tercemar berat',['Dinyatakan tercemar berat oleh BPLHD Jawa Barat bersama Cilamaya dan Cileungsi.','Sekitar 3,1 juta orang tinggal di daerah aliran sungainya. Sumber cemaran: limbah rumah tangga, industri, pertanian, dan peternakan.','Di hilir, Indeks Kualitas Air sungai-sungai Indramayu turun dari 50 (2023) ke 49,05 (2024), menurut detikJabar (November 2025).'],'Republika, 2015','https://news.republika.co.id/berita/nkog52/tiga-sungai-di-jawa-barat-tercemar-berat',['gosipgarut.id, 2019','https://www.gosipgarut.id/read/2019-9128/pemkab-garut-belum-bisa-berbuat-banyak-atasi-pencemaran-sungai-cimanuk.html']]];
   const ART={"cilamaya": "<svg viewBox=\"0 0 320 160\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"320\" height=\"160\" fill=\"#A9C7B5\"/><rect y=\"0\" width=\"320\" height=\"52\" fill=\"#CFE3E6\"/><path d=\"M0 52 L320 52 L320 70 L0 76Z\" fill=\"#6E9A5A\"/><g stroke=\"#5D8A4A\" stroke-width=\"2\"><path d=\"M10 60 l-3 -10 M10 60 l3 -10\"/><path d=\"M32 60 l-3 -10 M32 60 l3 -10\"/><path d=\"M54 60 l-3 -10 M54 60 l3 -10\"/><path d=\"M76 60 l-3 -10 M76 60 l3 -10\"/><path d=\"M98 60 l-3 -10 M98 60 l3 -10\"/><path d=\"M120 60 l-3 -10 M120 60 l3 -10\"/><path d=\"M142 60 l-3 -10 M142 60 l3 -10\"/><path d=\"M164 60 l-3 -10 M164 60 l3 -10\"/><path d=\"M186 60 l-3 -10 M186 60 l3 -10\"/><path d=\"M208 60 l-3 -10 M208 60 l3 -10\"/><path d=\"M230 60 l-3 -10 M230 60 l3 -10\"/><path d=\"M252 60 l-3 -10 M252 60 l3 -10\"/><path d=\"M274 60 l-3 -10 M274 60 l3 -10\"/><path d=\"M296 60 l-3 -10 M296 60 l3 -10\"/><path d=\"M318 60 l-3 -10 M318 60 l3 -10\"/></g><path d=\"M0 92 C 80 80 160 104 240 90 S 300 84 320 88 V160 H0Z\" fill=\"#14140F\"/><path d=\"M0 98 C 70 88 150 110 230 98 S 300 92 320 96\" stroke=\"#3B3B30\" stroke-width=\"2\" fill=\"none\"/><path d=\"M20 120 C 90 112 170 132 250 120\" stroke=\"#2C2C24\" stroke-width=\"2\" fill=\"none\"/><rect x=\"230\" y=\"62\" width=\"70\" height=\"26\" fill=\"#8A8F8C\"/><rect x=\"236\" y=\"68\" width=\"14\" height=\"20\" fill=\"#5E6461\"/><path d=\"M244 88 v8\" stroke=\"#5E6461\" stroke-width=\"3\"/></svg>", "cileungsi": "<svg viewBox=\"0 0 320 160\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"320\" height=\"160\" fill=\"#BFD6DA\"/><path d=\"M0 0 H320 V58 C 240 66 120 48 0 62Z\" fill=\"#7E9F78\"/><path d=\"M0 62 C 120 48 240 66 320 58 V160 H0Z\" fill=\"#23272A\"/><circle cx=\"40\" cy=\"80\" r=\"9\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"52\" cy=\"76\" r=\"7\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"64\" cy=\"82\" r=\"8\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"130\" cy=\"96\" r=\"10\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"144\" cy=\"92\" r=\"7\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"150\" cy=\"100\" r=\"6\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"220\" cy=\"78\" r=\"8\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"232\" cy=\"84\" r=\"9\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"246\" cy=\"80\" r=\"6\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"90\" cy=\"120\" r=\"8\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"102\" cy=\"116\" r=\"6\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"270\" cy=\"118\" r=\"9\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"282\" cy=\"124\" r=\"7\" fill=\"#F4F6F2\" opacity=\".9\"/><circle cx=\"180\" cy=\"130\" r=\"8\" fill=\"#F4F6F2\" opacity=\".9\"/><g transform=\"translate(196 108)\"><path d=\"M0 0 c10 -8 26 -8 34 0 c-8 8 -24 8 -34 0z\" fill=\"#6B6A60\"/><path d=\"M34 0 l8 -6 v12z\" fill=\"#6B6A60\"/><circle cx=\"8\" cy=\"-1\" r=\"1.5\" fill=\"#ddd\"/></g></svg>", "cimanuk": "<svg viewBox=\"0 0 320 160\" preserveAspectRatio=\"xMidYMid slice\"><rect width=\"320\" height=\"160\" fill=\"#C9DDE0\"/><path d=\"M0 0 H320 V50 C 240 58 120 42 0 56Z\" fill=\"#7C9C68\"/><path d=\"M0 56 C 120 42 240 58 320 50 V160 H0Z\" fill=\"#7A6A48\"/><path d=\"M0 74 C 90 64 200 82 320 70\" stroke=\"#94845E\" stroke-width=\"2\" fill=\"none\"/><g transform=\"translate(40 90) rotate(20)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#E4EAE6\"/></g><g transform=\"translate(70 104) rotate(-30)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#D9622B\"/></g><g transform=\"translate(120 88) rotate(60)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#E9B53C\"/></g><g transform=\"translate(160 112) rotate(10)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#E4EAE6\"/></g><g transform=\"translate(210 96) rotate(-15)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#9FC9C4\"/></g><g transform=\"translate(250 120) rotate(40)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#E4EAE6\"/></g><g transform=\"translate(290 92) rotate(-50)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#C84B32\"/></g><g transform=\"translate(100 130) rotate(5)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#E4EAE6\"/></g><g transform=\"translate(190 138) rotate(-20)\"><rect x=\"-9\" y=\"-3\" width=\"18\" height=\"6\" rx=\"2.5\" fill=\"#3B7EA1\"/></g><path d=\"M60 120 c10 -10 26 -8 30 2 c2 10 -8 14 -16 12 c-10 -2 -18 -6 -14 -14z\" fill=\"#F1F5F2\" opacity=\".7\"/><path d=\"M230 70 c8 -8 22 -6 26 2 c2 8 -6 12 -14 10 c-8 -2 -16 -6 -12 -12z\" fill=\"#F1F5F2\" opacity=\".7\"/></svg>"};
   return `<div class="rv-car"><div class="rv-tr" tabindex="0" aria-label="Sungai yang tercemar berat">${R.map(r=>`<article class="rv-s"><div class="rv-ph">${ART[r[0]]}<img src="${(window.TJ_IMG&&TJ_IMG[r[0]])||'img/sungai-'+r[0]+'.jpg'}" alt="Foto ${esc(r[1])}" loading="lazy" onerror="this.remove()"><span class="tag">${esc(r[3])}</span></div><div><h4>${esc(r[1])}</h4><span class="reg">${esc(r[2])}</span></div><ul>${r[4].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="src">Sumber: <a href="${r[6]}" target="_blank" rel="noopener">${esc(r[5])}</a>. Foto: <a href="${r[7][1]}" target="_blank" rel="noopener">${esc(r[7][0])}</a></p></article>`).join('')}</div><div class="rv-nav"><div class="dots">${R.map((_,i)=>`<button type="button" aria-label="Ke slide ${i+1}" aria-current="${i==0}"></button>`).join('')}</div><button type="button" class="b" data-d="-1" aria-label="Sebelumnya">‹</button><button type="button" class="b" data-d="1" aria-label="Berikutnya">›</button></div></div>`},
  ()=>{const C=70,R=Math.ceil(Y/C),dy=DATA.filter(r=>r.prov=='DI Yogyakarta'),nd=sum(dy.map(r=>r.n));let c='';for(let k=0;k<Y;k++){c+=`<circle cx="${k%C*10+5}" cy="${Math.floor(k/C)*10+5}" r="3.6"/>`}
   return `<div class="sv-big">${int(Y)}</div><div class="sv-sub">desa/kelurahan melaporkan air tercemar pada 2025</div><svg class="sv-dots" viewBox="0 0 ${C*10} ${R*10}" role="img" aria-label="${int(Y)} titik, satu titik satu desa"><g fill="#B8452F">${c}</g></svg><p class="sv-cap">Setiap titik = 1 desa. Jumlah ini lebih dari ${Math.floor(Y/nd)} kali seluruh desa di DI Yogyakarta (${int(nd)} desa), atau rata-rata 25 desa di setiap kabupaten/kota. Sumber: BPS, Podes 2025.</p>`},
  ()=>{const mx=Math.max(...ps.map(x=>x.pct));return `<b style="font-size:15px">Persentase desa yang melaporkan, per provinsi</b>${ps.map(x=>`<div class="sv-bar"><span>${esc(x.p)}</span><i style="width:${(x.pct/mx*100).toFixed(1)}%"></i><b>${fmt(x.pct)}%</b></div>`).join('')}<div class="sv-tops">${top.slice(0,3).map(r=>`<div><b>${fmt(r.pct)}%</b>${esc(r.nama)}</div>`).join('')}</div><p class="sv-cap">Tiga kabupaten/kota dengan persentase tertinggi.</p>`},
  ()=>{const ks=['X7','X1','X9','X8','X2','X5'];return `<b style="font-size:15px">Perubahan laju jika faktor naik 1 simpangan baku</b><p class="sv-cap" style="margin:2px 0 10px">Median IRR lokal GWCOMPR. Kanan = laju naik, kiri = laju turun.</p>${ks.map(k=>{const v=IRR[k][0],pc=(v-1)*100,w=Math.min(Math.abs(pc)/32*50,50);return `<div class="sv-f"><span><b>${esc(XN(k))}</b><small>signifikan di ${IRR[k][1]} dari 113 wilayah</small></span><div class="t"><i style="${pc>0?`left:50%;width:${w}%;background:var(--hi)`:`right:50%;width:${w}%;background:var(--lo)`}"></i></div><b style="text-align:right;color:${pc>0?'var(--hi)':'var(--lo)'}">${pc>0?'+':''}${fmt(pc,0)}%</b></div>`}).join('')}`},
  ()=>`<div class="sv-ch"><div><span><b>Regresi Poisson</b><small>Varians 4,8× rata-rata: overdispersi</small></span><span class="pill" style="background:#FBE7E2;color:var(--hi)">Tidak cukup</span></div><p class="sv-ar">↓</p><div><span><b>COM-Poisson</b><small>AICc 838,67, terbaik dari 8 model global</small></span><span class="pill" style="background:var(--lblue);color:var(--navy)">Baseline</span></div><p class="sv-ar">↓ Breusch-Pagan p = 0,0011</p><div class="win"><span><b>GWCOMPR</b><small>AICc 836,79 · pseudo-R² 0,794</small></span><span class="pill" style="background:var(--teal);color:#fff">Model final</span></div></div>`,
  ()=>`<div class="sv-act"><div><b>Tertibkan sampah ilegal</b>Faktor paling kuat: +29% laju per 1 SD.</div><div><b>Awasi limbah industri kecil</b>Desa berbasis industri: +23% laju.</div><div><b>Kelola banjir dan drainase</b>Banjir ikut menaikkan laju di sebagian wilayah.</div><a href="#lapor"><b>Laporkan pencemaran →</b>Templat laporan siap salin.</a><a href="#wilayah"><b>Cek wilayahmu →</b>Profil 113 kabupaten/kota.</a><a href="#latar"><b>Latar belakang →</b>Urgensi dan rumusan masalah.</a></div>`
 ];
 const steps=[...document.querySelectorAll('#ststeps .st-step')],vis=$('stvis'),dots=$('stdots');
 steps.forEach((st,i)=>{const m=st.querySelector('.st-vis-m');if(m)m.innerHTML=`<div class="st-vis">${SC[i]()}</div>`});
 dots.innerHTML=SC.map((_,i)=>`<button type="button" aria-label="Bagian ${i+1}" aria-current="${i==0}"></button>`).join('');
 let cur=-1;function show(i){if(i==cur)return;cur=i;steps.forEach((s,j)=>s.classList.toggle('on',j==i));[...dots.children].forEach((d,j)=>d.setAttribute('aria-current',j==i));
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;if(reduce){vis.innerHTML=SC[i]();return}
  vis.classList.add('fade');setTimeout(()=>{vis.innerHTML=SC[i]();vis.classList.remove('fade')},180)}
 show(0);
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)show(+e.target.dataset.s)})},{rootMargin:'-45% 0px -45% 0px'});steps.forEach(s=>io.observe(s))}
 dots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const i=[...dots.children].indexOf(b);steps[i].scrollIntoView({behavior:'smooth',block:'center'})});
})();

/* river carousel inside the story (rendered dynamically) */
document.addEventListener('click',e=>{const b=e.target.closest('.rv-nav button');if(!b)return;const car=b.closest('.rv-car'),tr=car.querySelector('.rv-tr'),w=tr.clientWidth+24;
 if(b.dataset.d)tr.scrollBy({left:+b.dataset.d*w});else{const i=[...b.parentNode.children].indexOf(b);tr.scrollTo({left:i*w})}});
document.addEventListener('scroll',e=>{const tr=e.target;if(!tr.classList||!tr.classList.contains('rv-tr'))return;const i=Math.round(tr.scrollLeft/(tr.clientWidth+24));
 tr.closest('.rv-car').querySelectorAll('.dots button').forEach((d,j)=>d.setAttribute('aria-current',j==i))},true);

/* ---------- router ---------- */
const VIEWS=['overview','latar','peta','wilayah','bandingkan','insight','spasial','edukasi','alur','data','tentang'];
function route(){let h=location.hash.slice(1)||'overview',v=h,sub=null;
 if(h.startsWith('wilayah-')){v='wilayah';sub=DATA.find(r=>r.slug==h.slice(8))}
 if(h=='lapor'){v='edukasi'}
 if(h=='story'){v='overview'}
 if(!VIEWS.includes(v))v='overview';
 VIEWS.forEach(x=>$('v-'+x).classList.toggle('on',x==v));
 document.querySelectorAll('#nav a,#navmore a').forEach(a=>a.dataset.v==v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('navmore').classList.remove('open');$('menu').setAttribute('aria-expanded','false');window.TJ_NAVFIT&&TJ_NAVFIT();
 if(v=='overview'){if(!omap)omap=makeMap('omap',{mini:1,click:r=>ovProfile(r.nama),hover:null});else omap.fix();ovProfile(CUR);ovCompare()}
 if(v=='peta'){if(!pmap){pmap=makeMap('pmap',{hover:pHover,click:r=>{pmap.focus(r.nama);pHover(r)}});if(pmap){pmap.set($('layer').value);pAll()}}else pmap.fix()}
 if(v=='wilayah')profile(sub?sub.nama:CUR);
 if(v=='bandingkan'){$('ca').innerHTML=opts(CMP[0]);$('cb').innerHTML=opts(CMP[1]);compare()}
 if(v=='spasial'){if(!lmY){lmY=makeMap('lmapY',{k:'ly',click:r=>location.hash='wilayah-'+r.slug});lmR=makeMap('lmapR',{k:'lr',click:r=>location.hash='wilayah-'+r.slug})}else{lmY&&lmY.fix();lmR&&lmR.fix()}}
 if(h=='lapor')setTimeout(()=>$('lapor').scrollIntoView(),50);else if(h=='story')setTimeout(()=>$('story').scrollIntoView(),50);else window.scrollTo(0,0);
 {const t=(v=='overview'?'':($('v-'+v).getAttribute('aria-label')+' | '))+'TirtaJawa';document.title=(window.TJ_I18N&&TJ_I18N.lang=='en'&&TJ_I18N.tr(t))||t}
}
addEventListener('hashchange',route);route();
$('menu').addEventListener('click',e=>{e.stopPropagation();const o=$('navmore').classList.toggle('open');$('menu').setAttribute('aria-expanded',o)});
document.addEventListener('click',e=>{if(!e.target.closest('#navmore'))$('navmore').classList.remove('open'),$('menu').setAttribute('aria-expanded','false')});
document.addEventListener('keydown',e=>{if(e.key=='Escape'&&$('navmore').classList.contains('open')){$('navmore').classList.remove('open');$('menu').setAttribute('aria-expanded','false');$('menu').focus()}});
addEventListener('claude:export',e=>e.detail&&e.detail.setRows&&e.detail.setRows('#tbl',DATA.map(r=>({"Peringkat":r.rk,"Kabupaten/kota":r.nama,"Provinsi":r.prov,"% desa":fmt(r.pct),"Desa tercemar":r.y,"Jumlah desa":r.n,"LISA":r.ly}))));
}
