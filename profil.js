/* © 2026 CAL · IELTS Cifocus · Semua hak dilindungi. Lihat LICENSE. */
'use strict';
/* profil, foto, perayaan akhir sesi, dan bagian Jalur 7.5–9 */
SEC.pro=['Jalur 7.5–9','Kesalahan kecil yang menahan skor tinggi','lav'];
Object.assign(TY,{pro:'Tingkat 8–9'});SK.pro='Jalur 7.5–9';
const bank1=bank;let proX=0;bank=async()=>{const b=await bank1();if(!proX){proX=1;await need('pro');D.proq.forEach((r,i)=>b.push(mkItem('pro','pr'+(i+1),'pro',r)))}return b};
/* ---------- avatar ---------- */
const AVA=['bird','rabbit','owl','fox','hedgehog','frog','bee','snail','squirrel','beaver','deer','turtle','tarsier','butterfly','tree','mush'];
const foto=()=>LS.get('foto','');
const avatar=(z=52)=>{const f=foto();return f?`<span class="ava" style="width:${z}px;height:${z}px"><img src="${f}" alt="" width="${z}" height="${z}"></span>`:`<span class="ava" style="width:${z}px;height:${z}px">${art(AVA.includes(CFG.ava)?CFG.ava:'bird',z*.8)}</span>`};
function shrink(file){return new Promise((ok,no)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const c=document.createElement('canvas'),n=256;c.width=c.height=n;const s=Math.min(i.naturalWidth,i.naturalHeight);c.getContext('2d').drawImage(i,(i.naturalWidth-s)/2,(i.naturalHeight-s)/2,s,s,0,0,n,n);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',.82))};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u})}
/* ---------- halaman profil & pengaturan ---------- */
const set0=R.set;
R.set=R.profil=async()=>{await set0();setTab('home');badges();const m=M(),L=lvl(XP.t),A=lvlAt(L),B=lvlAt(L+1),h=$('h1',m);h.textContent='Profil & pengaturan';
 const wk=Array.from({length:84},(_,i)=>{const d=new Date();d.setDate(d.getDate()-83+i);const n=ST.days[dkey(d)]||0;return`<i class="l${n>=40?3:n>=15?2:n?1:0}" title="${dkey(d)}: ${n}"></i>`}).join(''),bs=BDG.filter(b=>XP.b[b[0]]),done=Object.keys(LS.get('read',{})).length;
 const e=el(`<div><section class="card pcard"><div class="pav">${avatar(112)}</div><h2 id="pn">${esc(CFG.name)||(CFG.lang!=='id'?'Study friend':'Teman belajar')}</h2><p class="muted">Level ${L} · target band ${fb(CFG.target)}</p><div class="bar"><i style="width:${(XP.t-A)/(B-A)*100}%"></i></div><p class="muted">${XP.t} XP. ${B-XP.t} XP lagi ke level ${L+1}.</p><div class="pst"><div><b>${streak()}</b><small>hari beruntun</small></div><div><b>${answered()}</b><small>soal dijawab</small></div><div><b>${done}</b><small>materi selesai</small></div></div></section>
 <section class="card"><h2 style="margin-top:0">Foto profil</h2><div class="row"><label class="btn">Unggah foto<input type="file" id="pf" accept="image/*" hidden></label>${foto()?'<button class="btn alt" id="px">Hapus foto</button>':''}</div><p class="muted">Foto disimpan di perangkat ini saja, tidak dikirim ke mana pun.</p><h3>Atau pilih kartun</h3><div class="avas" role="group" aria-label="Pilihan kartun">${AVA.map(a=>`<button data-av="${a}" aria-pressed="${!foto()&&(CFG.ava||'bird')===a}" aria-label="${a}">${art(a,54)}</button>`).join('')}</div></section>
 <section class="card blue" id="bhs"><h2 style="margin-top:0"><span>Bahasa aplikasi</span></h2><div class="langs" role="group" aria-label="Bahasa aplikasi">${Object.entries(LANGS).map(([k,v])=>`<button data-lg="${k}" aria-pressed="${CFG.lang===k}"><b data-raw>${v[0]}</b></button>`).join('')}</div><p>Menu memakai bahasa pilihanmu. Materi, soal, dan pembahasannya berbahasa Inggris.</p></section>
 <section class="card"><h2 style="margin-top:0">12 minggu terakhir</h2><div class="heat">${wk}</div><p class="muted">Makin hijau, makin banyak soal yang dijawab hari itu.</p></section>
 <section class="card"><h2 style="margin-top:0">Lencana (${bs.length}/${BDG.length})</h2><div class="row">${bs.length?bs.map(b=>`<span class="bdg">${art(BA[b[0]],40)}<small>${b[1]}</small></span>`).join(''):'<span class="muted">Belum ada. Jawab 10 soal untuk lencana pertama.</span>'}</div></section><h2>Pengaturan</h2></div>`);
 const ban=h.closest('.ban')||h;ban.after(e);
 $('#pf').onchange=async x=>{x.stopPropagation();const f=x.target.files[0];if(!f)return;try{const d=await shrink(f);if(LS.set('foto',d)){toast('Foto profil diperbarui.');R.set()}}catch(y){toast('Foto ini tidak bisa dibaca. Coba JPG atau PNG.')}};const px=$('#px');if(px)px.onclick=()=>{LS.del('foto');R.set()};
 $$('[data-av]',e).forEach(b=>b.onclick=()=>{CFG.ava=b.dataset.av;saveCfg();LS.del('foto');sfx('ok');R.set()});
 $$('[data-lg]',e).forEach(b=>b.onclick=()=>{if(CFG.lang===b.dataset.lg)return;CFG.lang=b.dataset.lg;saveCfg();flush();location.hash='#/profil';location.reload()});
 const nm=$('#nm');nm.addEventListener('input',()=>$('#pn').textContent=nm.value.trim()||(CFG.lang!=='id'?'Study friend':'Teman belajar'))};
/* ---------- tombol kembali ---------- */
const UP=(p,a,b)=>({kelas:a?'kelas':'learn',bedah:a?'bedah':'learn',parafrase:'learn',jebakan:'learn',penguji:'learn',band:'learn',sesi:'home',profil:'home',set:'home',hutan:'home',plan:'home',news:'home',write:'drill',speak:'drill',sets:'drill',cerita:a?'cerita':'arena',arena:a?'arena':'',learn:b?'learn/'+a:a?'learn':''})[p];
const back0=decorate;decorate=()=>{back0();if(document.body.classList.contains('exam'))return;const m=M(),[p,a,b]=location.hash.slice(2).split('?')[0].split('/'),u=UP(p,a,b);if(!u||!m.firstElementChild||$('.bk',m))return;m.prepend(el(`<div class="bkr"><a class="bk" href="#/${u}" aria-label="Kembali"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M15 5L8 12L15 19" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div>`))};
/* ---------- perayaan menurut XP: 20 adegan Kiki ---------- */
const STAR='M0 -10L3 -3.600L10 -3L4.800 1.700L6.300 8.600L0 5L-6.300 8.600L-4.800 1.700L-10 -3L-3 -3.600Z';
const GERAK=!matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Kiki dari depan. m = wajah, k/r = sudut sayap kiri/kanan (0 turun, 150 terangkat, minus = ke dada), t = miring, l = lompat */
const MATA={
 buka:(x,o=0)=>`<ellipse cx="${x}" cy="82" rx="10" ry="12" fill="#1f1a1c"/><circle cx="${x+3.4+o}" cy="77" r="4" fill="#fff"/><circle cx="${x-3.500}" cy="87" r="2" fill="#fff"/>`,
 senang:x=>`<path d="M${x-11} 86Q${x} 68 ${x+11} 86" fill="none" stroke="#1f1a1c" stroke-width="6" stroke-linecap="round"/>`,
 pejam:x=>`<path d="M${x-11} 80Q${x} 93 ${x+11} 80" fill="none" stroke="#1f1a1c" stroke-width="5.500" stroke-linecap="round"/>`,
 bintang:x=>`<circle cx="${x}" cy="82" r="14" fill="#1f1a1c"/><path transform="translate(${x} 82) scale(1.150)" d="${STAR}" fill="#f7cf57"/>`,
 bawah:x=>`<ellipse cx="${x}" cy="84" rx="10" ry="11" fill="#1f1a1c"/><circle cx="${x+2}" cy="89" r="3.600" fill="#fff"/><path d="M${x-13} 77Q${x} 68 ${x+13} 77" fill="none" stroke="#33698a" stroke-width="5" stroke-linecap="round"/>`,
 haru:x=>`<ellipse cx="${x}" cy="83" rx="12" ry="14" fill="#1f1a1c"/><circle cx="${x+4}" cy="77" r="5" fill="#fff"/><circle cx="${x-4}" cy="89" r="3" fill="#fff"/><path d="M${x-10} 93q10 7 20 0" fill="none" stroke="#8fd0ea" stroke-width="4" stroke-linecap="round"/>`};
const PARUH='#e9a13a',PG2='#b8701f';
const BIBIR={
 lebar:`<path d="M103 100Q120 108 137 100Q136 128 120 130Q104 128 103 100Z" fill="#7a3035"/><path d="M109 121Q120 111 131 121Q128 130 120 130Q112 130 109 121Z" fill="#e58a83"/><path d="M100 101Q120 78 140 101Q120 113 100 101Z" fill="${PARUH}"/>`,
 oh:`<ellipse cx="120" cy="111" rx="10" ry="13" fill="#7a3035"/><path d="M103 101Q120 80 137 101Q120 110 103 101Z" fill="${PARUH}"/>`,
 senyum:`<path d="M101 98Q120 80 139 98Q132 112 120 119Q108 112 101 98Z" fill="${PARUH}"/><path d="M101 98Q120 114 139 98" fill="none" stroke="${PG2}" stroke-width="3.400" stroke-linecap="round"/>`,
 miring:`<path d="M102 99Q119 81 140 94Q134 111 121 118Q109 112 102 99Z" fill="${PARUH}"/><path d="M102 99Q123 113 140 94" fill="none" stroke="${PG2}" stroke-width="3.400" stroke-linecap="round"/>`,
 ragu:`<path d="M103 99Q120 84 137 99Q130 110 120 115Q110 110 103 99Z" fill="${PARUH}"/><path d="M103 100Q111 95 120 101Q129 106 137 99" fill="none" stroke="${PG2}" stroke-width="3.400" stroke-linecap="round"/>`};
const ALIS={datar:'',naik:`<path d="M80 60Q90 51 101 57M139 57Q150 51 160 60" fill="none" stroke="#28597a" stroke-width="5" stroke-linecap="round"/>`,garang:`<path d="M79 60L104 70M161 60L136 70" stroke="#28597a" stroke-width="6.500" stroke-linecap="round"/>`,sedih:`<path d="M79 68L101 58M161 68L139 58" stroke="#28597a" stroke-width="5" stroke-linecap="round"/>`,satu:`<path d="M80 66L102 66M139 56Q150 48 162 58" fill="none" stroke="#28597a" stroke-width="5" stroke-linecap="round"/>`};
const WAJAH={girang:['senang','senang','lebar','naik'],takjub:['bintang','bintang','lebar','naik'],kedip:['buka','senang','lebar','naik'],bangga:['pejam','pejam','miring','naik'],pede:['buka','pejam','miring','satu'],baca:['bawah','bawah','senyum','datar'],ramah:['buka','buka','senyum','datar'],santai:['pejam','pejam','senyum','datar'],kaget:['buka','buka','oh','naik'],malu:['haru','haru','ragu','sedih'],garang:['buka','buka','senyum','garang'],nyengir:['senang','buka','ragu','satu']};
const sayap=(sd,a,fl)=>{const x=sd>0?180:60,g=`<path d="M-9 -6C8 -12 25 8 27 34C28 50 23 66 14 75C10 77 8 73 8 69C5 73 0 73 -1 68C-6 70 -10 66 -9 61C-19 44 -23 8 -9 -6Z" fill="#28597a"/><path d="M13 22Q17 42 13 57M2 26Q6 42 3 55" fill="none" stroke="#6ba3bd" stroke-width="3" stroke-linecap="round"/>`,an=fl&&GERAK?`<animateTransform attributeName="transform" type="rotate" values="${-a};${-a+fl};${-a}" dur=".5s" repeatCount="indefinite"/>`:'';return`<g transform="translate(${x} 118) scale(${sd} 1)"><g transform="rotate(${-a})">${an}${g}</g></g>`};
const ujung=(sd,a,p=70)=>[(sd>0?180:60)+sd*p*Math.sin(a*Math.PI/180),118+p*Math.cos(a*Math.PI/180)];
const PR={
 medal:`<path d="M84 122L112 160M156 122L128 160" stroke="#c8503c" stroke-width="12"/><path d="M84 122L112 160M156 122L128 160" stroke="#fbe3c0" stroke-width="3"/><circle cx="120" cy="172" r="22" fill="#dda22f"/><circle cx="120" cy="172" r="17" fill="#f2c04a"/><path transform="translate(120 172) scale(1.150)" d="${STAR}" fill="#fff6da"/>`,
 topi:`<g transform="rotate(-6 120 40)"><path d="M82 34V56Q120 68 158 56V34Z" fill="#2c3440"/><path d="M52 32L120 6L188 32L120 58Z" fill="#3b4656"/><path d="M120 32L178 41V66" fill="none" stroke="#f2c04a" stroke-width="4" stroke-linecap="round"/><path d="M172 63h12l3 18h-18Z" fill="#f2c04a"/></g>`,
 telinga:`<path d="M54 86C54 12 186 12 186 86" fill="none" stroke="#e07b39" stroke-width="10"/><rect x="38" y="66" width="26" height="42" rx="13" fill="#c8602c"/><rect x="176" y="66" width="26" height="42" rx="13" fill="#c8602c"/>`,
 nada:`<g fill="none" stroke="#3f7a55" stroke-width="5" stroke-linecap="round"><path d="M224 40v-28l18 -5v26"/><path d="M8 58v-26"/></g><g fill="#3f7a55"><ellipse cx="218" cy="41" rx="7" ry="6"/><ellipse cx="236" cy="34" rx="7" ry="6"/><ellipse cx="2" cy="59" rx="7" ry="6"/></g>`,
 buku:`<path d="M54 146Q88 136 120 150Q152 136 186 146V152H54Z" fill="#fdf4df"/><path d="M46 150Q86 142 120 156Q154 142 194 150V204Q154 196 120 210Q86 196 46 204Z" fill="#8a3f3a"/><path d="M120 156V210" stroke="#6d2f2c" stroke-width="5"/><path transform="translate(157 176) scale(1.250)" d="${STAR}" fill="#f2c04a"/><path d="M64 168q20 -3 38 3M64 180q14 -2 26 1" stroke="#d99a86" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 tumpuk:`<rect x="50" y="209" width="140" height="17" rx="5" fill="#c8503c"/><rect x="60" y="213" width="126" height="9" fill="#fdf4df"/><rect x="40" y="226" width="146" height="18" rx="5" fill="#6fae69"/><rect x="50" y="230" width="132" height="10" fill="#fdf4df"/><path d="M76 209v17M96 226v18" stroke="#f2c04a" stroke-width="7"/>`,
 pialaAtas:()=>`<g transform="translate(76 -58) scale(.74)">${AR.trophy}</g>`,
 pialaPeluk:()=>`<g transform="translate(74 122) scale(.78)">${AR.trophy}</g>`,
 tunas:()=>`<g transform="translate(92 -4) scale(.46)">${AR.sprout.replace(/^<path[^>]*>(<path[^>]*>)?/,'')}</g>`,
 plester:`<g transform="translate(152 56) rotate(-24)"><rect x="-19" y="-8" width="38" height="16" rx="8" fill="#f3cda4"/><rect x="-7" y="-8" width="14" height="16" fill="#fbe9cd"/></g>`,
 ikat:`<path d="M60 62Q120 40 180 62L183 74Q120 53 57 74Z" fill="#c8503c"/><path d="M181 66q22 -10 34 4q-16 0 -20 8q12 4 14 18q-22 -6 -28 -24Z" fill="#a83c2c"/><path transform="translate(120 56) scale(.8)" d="${STAR}" fill="#fff3cf"/>`,
 keringat:`<path d="M196 48q12 16 0 22q-12 -6 0 -22Z" fill="#8fd0ea"/>`,
 hati:`<g fill="#d9695f"><path d="M212 44c-8 -12 -25 -2 -17 11c4 7 11 11 17 16c6 -5 13 -9 17 -16c8 -13 -9 -23 -17 -11Z"/><path transform="translate(-86 -6) scale(.6)" d="M212 84c-8 -12 -25 -2 -17 11c4 7 11 11 17 16c6 -5 13 -9 17 -16c8 -13 -9 -23 -17 -11Z"/></g>`,
 kilau:`<g fill="#f2c04a">${[[14,40,1],[228,20,1.3],[30,-4,.8],[236,100,.8]].map(([x,y,z])=>`<path transform="translate(${x} ${y}) scale(${z})" d="M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z"/>`).join('')}</g>`,
 teh:`<path d="M146 166c18 -3 20 24 0 23" fill="none" stroke="#4b8f5a" stroke-width="8"/><path d="M92 156H148L143 200Q120 208 97 200Z" fill="#6fae69"/><ellipse cx="120" cy="156" rx="28" ry="7" fill="#6d432c"/><path d="M110 146q-6 -8 0 -14M130 146q-6 -8 0 -14" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"/>`,
 syal:`<path d="M66 122Q120 146 174 122L178 138Q120 164 62 138Z" fill="#c8503c"/><path d="M142 144l22 -6l10 42l-20 5Z" fill="#c8503c"/><path d="M84 130l-4 15M108 137l-1 15M132 137l1 15" stroke="#fbe3c0" stroke-width="5"/>`};
/* benda yang dipegang di ujung sayap */
const PG={
 bendera:([x,y])=>`<g transform="translate(${x} ${y}) rotate(12)"><path d="M0 26V-70" stroke="#6a4a33" stroke-width="7" stroke-linecap="round"/><path d="M3 -70C22 -82 34 -62 56 -72V-34C36 -24 24 -44 3 -32Z" fill="#c8503c"/><path transform="translate(28 -52)" d="${STAR}" fill="#fff3cf"/></g>`,
 balon:([x,y])=>`<path d="M${x} ${y}L${x-22} ${y-60}M${x} ${y}L${x+4} ${y-76}M${x} ${y}L${x+28} ${y-54}" stroke="#8f7d6b" stroke-width="2"/><ellipse cx="${x-24}" cy="${y-76}" rx="16" ry="20" fill="#6fae69"/><ellipse cx="${x+30}" cy="${y-70}" rx="16" ry="20" fill="#f2c04a"/><ellipse cx="${x+4}" cy="${y-94}" rx="18" ry="22" fill="#e07b39"/>`,
 pensil:([x,y])=>`<g transform="translate(${x} ${y}) rotate(14)"><rect x="-9" y="-62" width="18" height="92" fill="#f2c04a"/><rect x="-3" y="-62" width="6" height="92" fill="#dda22f"/><rect x="-9" y="28" width="18" height="14" rx="4" fill="#e58a83"/><path d="M-9 -62L0 -86L9 -62Z" fill="#fbe3c0"/><path d="M-3.300 -77L0 -86L3.300 -77Z" fill="#3b3430"/></g>`,
 lentera:([x,y])=>`<circle cx="${x}" cy="${y+38}" r="44" fill="#f8dc84" opacity=".5"/><g transform="translate(${x-36} ${y-6}) scale(.6)">${AR.lantern}</g>`,
 payung:([x,y])=>`<g transform="translate(${x} ${y})"><path d="M4 24L-20 -92" stroke="#6a4a33" stroke-width="6" stroke-linecap="round"/><path d="M-138 -58C-120 -128 32 -140 66 -70Q48 -82 32 -68Q14 -84 -4 -68Q-24 -84 -46 -65Q-68 -80 -90 -61Q-114 -72 -138 -58Z" fill="#c8503c"/><path d="M-90 -61Q-68 -80 -46 -65C-46 -90 -34 -108 -24 -116C-58 -112 -82 -88 -90 -61ZM-4 -68Q14 -84 32 -68C24 -94 4 -110 -24 -116C-12 -106 -4 -88 -4 -68Z" fill="#e58a6c"/></g><g stroke="#6ba3bd" stroke-width="4.500" stroke-linecap="round"><path d="M14 40l-5 15M30 92l-5 15M10 140l-5 15M250 60l-5 15M238 112l-5 15M254 150l-5 15"/></g>`};
/* adegan: [wajah, sayap kiri, sayap kanan, {t,l,d:depan,b:belakang,p:[sisi,benda],f:kepak}] */
const KIKI=[
 [['takjub',155,155,{l:18,d:['pialaAtas','kilau'],f:0}],['girang',140,150,{l:22,d:['medal'],p:[1,'balon'],f:0}],['bangga',28,150,{d:['medal','topi'],p:[1,'bendera']}],['girang',150,150,{l:14,b:['tumpuk'],d:['topi','kilau'],f:22,n:1}]],
 [['kedip',30,150,{t:-5,d:['medal','kilau'],f:0}],['pede',24,24,{t:4,d:['topi'],b:['tumpuk'],n:1}],['takjub',-42,-42,{d:['pialaPeluk']}],['girang',145,145,{l:14,d:['hati'],f:24}]],
 [['baca',-34,-34,{d:['buku']}],['girang',70,110,{t:-7,d:['telinga','nada'],f:26}],['ramah',20,140,{t:4,p:[1,'pensil'],b:['tumpuk'],n:1}],['kedip',26,128,{t:-6,d:['hati'],f:24}]],
 [['ramah',16,96,{t:-3,p:[1,'lentera']}],['kaget',58,58,{d:['tunas','kilau']}],['santai',-46,-46,{d:['teh']}],['pede',20,118,{t:5,p:[1,'pensil']}]],
 [['malu',-30,-30,{t:-5,d:['plester','keringat']}],['garang',118,118,{d:['ikat'],f:16}],['santai',-46,-46,{d:['syal','teh']}],['nyengir',18,122,{t:3,p:[1,'payung']}]]];
function adegan([m,k,r,o={}],z=260){const w=WAJAH[m],y=-(o.l||0),dp=o.d||[],get=p=>typeof PR[p]==='function'?PR[p]():PR[p],hold=k<0,pg=o.p?PG[o.p[1]](ujung(o.p[0],o.p[0]>0?r:k)):'',S=sayap(-1,k,o.f)+sayap(1,r,o.p?0:o.f),tanah=o.n?246:212;
 return`<svg viewBox="-24 -70 288 324" width="${z}" height="${z*1.125}" aria-hidden="true"><ellipse cx="120" cy="${tanah}" rx="${o.l?54:74}" ry="9" fill="#1f3a2c" opacity=".17"/>${(o.b||[]).map(get).join('')}<g transform="translate(0 ${y+(o.n?2:4)})"><g transform="rotate(${o.t||0} 120 200)">
 ${pg}${hold?'':S}
 <path d="M96 190L74 214L104 210ZM144 190L166 214L136 210Z" fill="#28597a"/>
 <path d="M100 200v8m0 0l-12 3m12 -3l0 5m0 -5l11 3M140 200v8m0 0l-11 3m11 -3l0 5m0 -5l12 3" fill="none" stroke="#5a4636" stroke-width="5.500" stroke-linecap="round"/>
 <path d="M112 40C100 28 98 14 104 4C112 10 116 20 118 28C120 14 128 4 138 0C142 14 136 30 128 40Z" fill="#28597a"/>
 <path d="M120 32C166 32 184 66 186 108C194 160 166 204 120 204C74 204 46 160 54 108C56 66 74 32 120 32Z" fill="#33698a"/>
 <path d="M74 50C88 38 104 35 120 35C104 42 88 52 78 68C70 80 64 84 62 78C62 68 66 58 74 50Z" fill="#4b87a6"/>
 <path d="M70 134Q120 116 170 134C178 170 156 199 120 199C84 199 62 170 70 134Z" fill="#e58b3f"/><path d="M86 166Q120 150 154 166C152 188 140 199 120 199C100 199 88 188 86 166Z" fill="#f7ead0"/><path d="M84 142l5 6M98 138l4 6M142 138l-4 6M156 142l-5 6" stroke="#c96f28" stroke-width="3" stroke-linecap="round"/>
 <path d="M120 66C108 50 66 54 66 86C66 112 92 124 120 124C148 124 174 112 174 86C174 54 132 50 120 66Z" fill="#d3e6ea"/>
 <ellipse cx="78" cy="102" rx="10" ry="7" fill="#eea58f"/><ellipse cx="162" cy="102" rx="10" ry="7" fill="#eea58f"/>
 <g class="${/buka|haru|bawah/.test(w[0]+w[1])&&w[0]===w[1]?'eye':''}">${MATA[w[0]](90)}${MATA[w[1]](150)}</g>${BIBIR[w[2]]}${ALIS[w[3]]}
 ${dp.map(get).join('')}${hold?S:''}</g></g></svg>`}
let SX=XP.t;addEventListener('hashchange',()=>{SX=XP.t;const c=$('.cele');c&&c.remove()});
const CEL=[[40,['Wah, kamu hebat!','Luar biasa! Band 9 makin dekat.','Gila, keren banget!']],
[25,['Keren! Pertahankan.','Mantap, kamu makin tajam!','Hebat, tinggal dipoles.']],
[14,['Bagus! Terus maju.','Nah, mulai panas!','Langkahmu mantap.']],
[6,['Lumayan! Sedikit lagi.','Pelan-pelan asal konsisten.','Sip, lanjut satu sesi lagi?']],
[0,['Nggak apa-apa, coba lagi yuk!','Salah hari ini, benar di hari tes.','Baca pembahasannya, lalu balas!']]];
let lastC='';
function cele(r=0,o={}){const x=o.x??XP.t-SX;SX=XP.t;if(document.body.classList.contains('exam'))return;let k=CEL.findIndex(c=>x>=c[0]);if(k<0)k=4;const sc=pick(KIKI[k].filter(s=>JSON.stringify(s)!==lastC));lastC=JSON.stringify(sc);const old=$('.cele');old&&old.remove();
 const c=el(`<div class="cele c${k}" role="dialog" aria-modal="true" aria-label="+${x} XP"><div class="cw"><div class="ch">${adegan(sc)}</div><b class="cm">${pick(CEL[k][1])}</b><div class="sign"><div><b>+<i>0</i></b><small>XP</small></div>${o.sim?'':`<div><b>${Math.round(r*100)}%</b><small>Akurasi</small></div>`}<div><b>${streak()}</b><small>hari beruntun</small></div></div><button class="btn wide">Lanjut</button></div>${HILL}</div>`);document.body.append(c);
 if(k<=1){party0('');$('#toast').classList.remove('on')}sfx(k<=2?'win':'ok');const n=$('.sign i',c),t0=Date.now(),iv=setInterval(()=>{const p=Math.min(1,(Date.now()-t0)/800);n.textContent=Math.round(x*p);if(p>=1)clearInterval(iv)},40);$('.btn',c).focus({preventScroll:true});$('.btn',c).onclick=()=>{c.classList.add('off');setTimeout(()=>c.remove(),260)}}
/* ---------- v11: penata rapi ----------
   Tombol dalam satu kelompok dibuat sama lebar dan sama tinggi. Jumlah kolom dipilih dari teks terpanjang
   (jadi aman untuk semua bahasa menu); sisa baris terakhir direntang atau ditaruh di tengah. */
const TB='.btn,.chip,.saybtn,.ltr,.wbtn,.tile,.card,.bdg';
function kolom(n,W,g,m,k,min){ // m: lebar teks satu baris, k: kata terpanjang
 const muat=c=>(W-g*(c-1))/c;let A=[];for(let c=1;c<=Math.min(n,8);c++)if(muat(c)>=Math.max(min,m)-.5)A.push(c);
 const b=A[A.length-1]||1;if(b>1){const pas=A.filter(c=>c>1&&n%c===0);if(n<=b)return n;const t=pas[pas.length-1];return t&&t>=b/2?t:b}
 return n>1&&muat(2)>=k&&m<=muat(2)*1.9?2:1}
function tata(e){
 if(e.style.gridTemplateColumns||e.closest('.timer,.bkr,summary,.go,.feed .sb')||e.style.display==='inline-flex')return;
 const K=[...e.children].filter(x=>!x.hidden);if(!K.length||!e.clientWidth)return;
 const ubin=e.classList.contains('grid')&&!K.some(x=>x.matches('.btn'));if(!K.every(x=>x.matches(TB))||(!ubin&&K.some(x=>x.matches('.tile,.card')))){if(e.classList.contains('rapi')){e.classList.remove('rapi');K.forEach(x=>x.style.gridColumn='')}return}
 const cs=getComputedStyle(e),W=e.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),sg=Math.round(W)+'|'+K.map(x=>x.textContent).join('|');if(e._sg===sg&&e.classList.contains('rapi')&&K.every(x=>x.style.gridColumn))return;e._sg=sg;
 const g=ubin?14:8;let c;
 if(ubin){c=e.dataset.k?+e.dataset.k:Math.max(1,Math.floor((W+g)/(146+g)));if(c>K.length)c=K.length;if(!e.dataset.k){while(c>2&&K.length%c)c--}}
 else{e.classList.remove('rapi');e.classList.add('ukur');const m=Math.max(...K.map(x=>x.getBoundingClientRect().width));e.classList.add('ukur2');const k=Math.max(...K.map(x=>x.getBoundingClientRect().width));e.classList.remove('ukur','ukur2');c=kolom(K.length,W,g,Math.ceil(m),Math.ceil(k),44);const p=c<2&&K.length>1&&K[0].matches('.chip')&&k*.84<=(W-g)/2;if(p)c=2;e.classList.toggle('padat',p)}
 const r=K.length%c;e.style.setProperty('--k',c*(r>1&&c<=3?r:1)*2);e.classList.add('rapi');const u=(r>1&&c<=3?r:1)*2;
 K.forEach((x,i)=>{const s=i-(K.length-r);x.style.gridColumn=r&&s>=0?(c<=3?`span ${2*c*(r>1?r:1)/r}`:s===0?`${c-r+1} / span 2`:'span 2'):`span ${u}`})}
/* deret geser: selalu 2 atau 3 pilihan utuh di layar, tidak ada yang terpotong */
function geser(e){const n=e.children.length;let t=e._gr;if(!t||!t.isConnected){t=e._gr=el('<div class="relk" aria-hidden="true"><i></i></div>');e.after(t);e.addEventListener('scroll',()=>rel(e),{passive:true})}
 const W=e.clientWidth,sg=W+'|'+e.textContent;if(e._sg!==sg){e._sg=sg;e.classList.remove('geser');e.classList.add('ukur','ukur2');const k=Math.max(...[...e.children].map(x=>x.getBoundingClientRect().width));e.classList.remove('ukur2');const m=[...e.children].map(x=>x.getBoundingClientRect().width).sort((a,b)=>a-b)[Math.floor(n*.8)];e.classList.remove('ukur');
  let v=Math.max(2,Math.min(6,Math.floor((W+8)/(150+8))));if(k<=(W-16)/3&&m<=(W-16)/3*1.25)v=Math.max(3,v);e.style.setProperty('--v',v);e.classList.add('geser');
  const j=[...e.children].findIndex(x=>x.classList.contains('on')),pos=Math.max(0,Math.min(n-v,j-(v>2?1:0)))*(W+8)/v,ke=()=>{e.scrollLeft=(getComputedStyle(e).direction==='rtl'?-1:1)*pos;rel(e)};if(j>=0){ke();requestAnimationFrame(ke)}}
 rel(e)}
function rel(e){const t=e._gr;if(!t)return;const a=e.clientWidth/e.scrollWidth,p=Math.abs(e.scrollLeft)/Math.max(1,e.scrollWidth-e.clientWidth);t.hidden=a>.99;const i=t.firstChild;i.style.width=a*100+'%';i.style.marginInlineStart=p*(1-a)*100+'%'}
function rapikan(){const m=M();if(!m)return;m.querySelectorAll('.chips').forEach(e=>e.classList.contains('wrap')||e.children.length<=4?tata(e):geser(e));m.querySelectorAll('.row,.grid,#o').forEach(tata)}
new MutationObserver(rapikan).observe($('#main'),{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden','open']});
let rpT;addEventListener('resize',()=>{clearTimeout(rpT);rpT=setTimeout(rapikan,80)});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(rapikan);
keepChip=()=>{}; /* posisi deret kini diatur geser() */
/* petunjuk soal kosakata ikut bahasa menu (kalimat Inggrisnya tetap) */
if(EN&&CFG.lang!=='id'){const fx=fixItem,JP=new Set(['kata','ketik','awl','phr','idiom','reg','arti','fam','kolo']);fixItem=x=>{x=fx(x);if(JP.has(x.type)&&typeof x.q==='string'&&window.trNode){const d=document.createElement('div');d.innerHTML=x.q;trNode(d);x.q=d.innerHTML}return x}}
