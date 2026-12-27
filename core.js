/* © 2026 CAL · IELTS Cifocus · Semua hak dilindungi. Lihat LICENSE. */
'use strict';
window.D={};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
/* ---------- penyimpanan: semua nama memakai awalan ielts2_ ---------- */
const PRE='ielts2_';
const LS={
 get(k,d){try{const v=localStorage.getItem(PRE+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem(PRE+k,JSON.stringify(v));return true}catch(e){toast('Penyimpanan penuh. Buat cadangan lalu hapus draf lama.');return false}},
 del(k){try{localStorage.removeItem(PRE+k)}catch(e){}},
 keys(){const r=[];try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(PRE))r.push(k)}}catch(e){}return r}
};
const CFG=Object.assign({name:'',target:7.5,date:'',weeks:8,theme:'auto',accent:'uk',rate:1,vuk:'',vus:''},LS.get('cfg',{}));
if(CFG.target<7.5)CFG.target=7.5;
/* bahasa tampilan: id = teks asli; en = semua Inggris; lainnya = menu diterjemahkan, materi Inggris */
const LANGS={id:['Bahasa Indonesia','Indonesian'],en:['English','English'],ms:['Bahasa Melayu','Malay'],es:['Español','Spanish'],fr:['Français','French'],de:['Deutsch','German'],pt:['Português','Portuguese'],it:['Italiano','Italian'],nl:['Nederlands','Dutch'],tr:['Türkçe','Turkish'],ru:['Русский','Russian'],ar:['العربية','Arabic'],hi:['हिन्दी','Hindi'],th:['ไทย','Thai'],vi:['Tiếng Việt','Vietnamese'],zh:['中文','Chinese'],ja:['日本語','Japanese'],ko:['한국어','Korean']};
if(!LANGS[CFG.lang])CFG.lang='id';
const locale=()=>CFG.lang==='id'?'id-ID':CFG.lang==='en'?'en-GB':CFG.lang==='ar'?'ar-u-nu-latn':CFG.lang;
const saveCfg=()=>LS.set('cfg',CFG);
/* ---------- utilitas ---------- */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const md=s=>String(s).replace(/\[\[(.+?)\]\]/g,'<span class="en" lang="en">$1</span>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const strip=s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0],ri=(a,b)=>a+(Math.random()*(b-a+1)|0);
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const fdate=k=>new Date(k+'T12:00').toLocaleDateString(locale(),{day:'numeric',month:'short',year:'numeric'});
const mmss=s=>{s=Math.max(0,Math.ceil(s));return String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const words=t=>(t.trim().match(/\S+/g)||[]).filter(w=>/[A-Za-z0-9]/.test(w)).length;
const r5=x=>Math.floor(x*2+.5)/2;
const fb=x=>Number(x).toFixed(1);
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2800)}
async function copy(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('Tersalin. Tempel di chat Claude.')}
function el(h){const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstElementChild}
const ICO={vol:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>'};
/* say(teks, suara) => tombol putar normal + pelan */
const say=(t,v='')=>`<span class="row" style="display:inline-flex;gap:6px"><button class="saybtn" data-say="${esc(strip(t))}" data-v="${v}" aria-label="Putar">${ICO.vol}</button><button class="saybtn" data-say="${esc(strip(t))}" data-v="${v}" data-slow="1">Pelan</button></span>`;
/* ---------- data dimuat sesuai tab ---------- */
const loading={};
const EXTRA={reading:['reading2','reading3'],listening:['listening2','listening3'],mini:['mini2'],vocab:['vocab2'],wri:['wri2']}; /* berkas tambahan */
const load1=n=>D[n]?Promise.resolve():loading[n]||(loading[n]=new Promise((ok,no)=>{const s=document.createElement('script');s.src='data-'+n+'.js';s.onload=()=>ok(1);s.onerror=()=>{delete loading[n];s.remove();no(new Error('Gagal memuat '+n))};document.head.append(s)}));
/* mini2 juga menambah soal grammar, writing, dan speaking, jadi dimuat terakhir */
async function need(...ns){await Promise.all(ns.map(load1));for(const n of ns)for(const x of EXTRA[n]||[])await load1(x)}
/* ---------- suara ---------- */
const synth=window.speechSynthesis;let VO=[],playTok=0,curU=null;
const NOVEL=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|\bfred\b|junior|ralph|kathy|deranged|hysterical|pipe|princess|eddy|\bflo\b|grandma|grandpa|\breed\b|rocko|\bsandy\b|shelley/i;
const PREF={ukm:['Daniel','Arthur','Oliver','UK English Male','Ryan','George'],ukf:['Kate','Serena','Stephanie','Martha','UK English Female','Sonia','Libby','Hazel'],usf:['Samantha','Ava','Allison','Zoe','Susan','Nicky','Joelle','Google US English','Aria','Jenny','Zira'],usm:['Aaron','Evan','Nathan','Tom','Alex','Guy','David'],auf:['Karen','Catherine','Matilda','Natasha'],aum:['Lee','Gordon','William']};
const LOC={uk:'en-GB',us:'en-US',au:'en-AU'};
const vlang=v=>v.lang.replace('_','-');
function loadVoices(){if(!synth)return;const v=synth.getVoices().filter(x=>/^en/i.test(x.lang)&&!NOVEL.test(x.name));if(v.length)VO=v}
if(synth){loadVoices();try{synth.addEventListener('voiceschanged',loadVoices)}catch(e){synth.onvoiceschanged=loadVoices}let n=0;const iv=setInterval(()=>{loadVoices();if(VO.length||++n>20)clearInterval(iv)},300)}
const hq=a=>a.slice().sort((x,y)=>/enhanced|premium|natural/i.test(y.name)-/enhanced|premium|natural/i.test(x.name));
function voiceFor(code){ // code: ukm ukf usm usf aum auf uk us
 if(!VO.length)loadVoices();
 if(code==='uk'||code==='us'){const man=VO.find(v=>v.voiceURI===CFG['v'+code]);if(man)return{v:man,exact:1};for(const c of code==='uk'?['ukm','ukf']:['usf','usm']){const r=voiceFor(c);if(r.exact)return r}return voiceFor(code==='uk'?'ukm':'usf')}
 for(const n of PREF[code]||[]){const h=hq(VO.filter(v=>new RegExp('\\b'+n+'\\b','i').test(v.name)&&(vlang(v)===LOC[code.slice(0,2)])));if(h[0])return{v:h[0],exact:1}}
 const loc=VO.filter(v=>vlang(v)===LOC[code.slice(0,2)]);
 return{v:hq(loc)[0]||VO.find(v=>/en-(GB|US)/.test(vlang(v)))||VO[0]||null,exact:0}
}
function chunk(t){const out=[];for(const s of t.match(/[^.!?]+[.!?]*["')]*\s*/g)||[t]){if(s.length<200)out.push(s);else{let c='';for(const w of s.split(/(?<=,)\s|\s/)){if((c+w).length>180){out.push(c);c=''}c+=w+' '}out.push(c)}}
 // gabungkan potongan pendek supaya alami (mis. "Dr.", "7.30")
 const m=[];for(const s of out){if(m.length&&m[m.length-1].length+s.length<190)m[m.length-1]+=s;else m.push(s)}return m.map(s=>s.trim()).filter(Boolean)}
function stopSay(){playTok++;try{synth&&synth.cancel()}catch(e){}document.dispatchEvent(new Event('saystop'))}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
/* parts:[{text,voice}|{pause:detik}] */
async function speak(parts,{rate=1,onpart}={}){
 if(!synth){toast('Browser ini tidak mendukung suara.');return false}
 stopSay();const tok=playTok;await wait(70);
 const used={};
 for(const [i,p] of parts.entries()){
  if(tok!==playTok)return false;onpart&&onpart(i,p);
  if(p.pause){const e=Date.now()+p.pause*1000;while(Date.now()<e){if(tok!==playTok)return false;if(p.skip&&p.skip())break;await wait(120)}continue}
  const r=voiceFor(p.voice||CFG.accent),code=p.voice||CFG.accent;
  // dua pembicara tidak boleh terdengar sama: bila suaranya sama, ubah nada
  let pitch=1;if(code.length===3){if(!r.exact)pitch=code[2]==='f'?1.18:.82;const uri=r.v?r.v.voiceURI:'x';const same=Object.entries(used).find(([c,u])=>c!==code&&u.uri===uri&&Math.abs(u.pitch-pitch)<.1);if(same)pitch=pitch>=1?.8:1.2;if(used[code])pitch=used[code].pitch;else used[code]={uri,pitch}}
  for(const c of chunk(p.text)){
   if(tok!==playTok)return false;
   await new Promise(res=>{const u=new SpeechSynthesisUtterance(c);curU=u;if(r.v){u.voice=r.v;u.lang=vlang(r.v)}else u.lang=LOC[code.slice(0,2)]||'en-GB';u.rate=rate*.97;u.pitch=pitch;
    let done=0;const t0=Date.now(),fin=()=>{if(!done){done=1;clearInterval(iv);res()}};u.onend=fin;u.onerror=fin;
    const iv=setInterval(()=>{const e=Date.now()-t0;if(tok!==playTok)fin();else if(e>2500&&!synth.speaking&&!synth.pending)fin();else if(e>c.length*260/rate+9000)fin()},250);synth.speak(u)});
  }
  if(tok===playTok)await wait(p.gap||160);
 }
 return tok===playTok}
const RATE=s=>s?.68:CFG.rate;
let unlocked=false;addEventListener('touchend',()=>{if(!unlocked&&synth){unlocked=true;const u=new SpeechSynthesisUtterance(' ');u.volume=0;try{synth.speak(u)}catch(e){}}},{passive:true});
/* naskah: "S1: teks" per baris; "[p20]" jeda; huruf dieja sudah dipisah koma */
function script(txt,cast){return txt.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>{const p=l.match(/^\[p(\d+)\]$/);if(p)return{pause:+p[1]};const m=l.match(/^([A-Z][A-Za-z0-9]*):\s*(.+)$/);if(!m)throw new Error('Baris naskah: '+l);return{who:m[1],text:m[2],voice:cast[m[1]]||'ukf'}})}
const NAMES={N:'Narator'};
const transcript=(s,cast)=>script(s,cast).filter(p=>!p.pause).map(p=>`<p><b>${NAMES[p.who]||p.who}:</b> <span class="en" lang="en">${esc(p.text)}</span> <button class="saybtn" style="min-height:34px;min-width:40px" data-say="${esc(p.text)}" data-v="${p.voice}" aria-label="Putar baris ini">${ICO.vol}</button></p>`).join('');
/* ketuk kata Inggris => putar kata / kalimat */
function wordAt(x,y){let r;if(document.caretPositionFromPoint){const p=document.caretPositionFromPoint(x,y);if(p)r={n:p.offsetNode,o:p.offset}}else if(document.caretRangeFromPoint){const p=document.caretRangeFromPoint(x,y);if(p)r={n:p.startContainer,o:p.startOffset}}
 if(!r||r.n.nodeType!==3)return null;const t=r.n.data;let a=r.o,b=r.o;while(a>0&&/[\w'’-]/.test(t[a-1]))a--;while(b<t.length&&/[\w'’-]/.test(t[b]))b++;const w=t.slice(a,b).replace(/^['’-]+|['’-]+$/g,'');
 const full=r.n.parentElement.closest('.en').textContent.trim();const idx=full.indexOf(t.slice(a,b));let s=full;if(full.length>160){const parts=full.match(/[^.!?]+[.!?]*/g)||[full];s=(parts.find(q=>q.includes(t.slice(Math.max(0,a-12),b).trim()))||parts.find(q=>q.includes(w))||full).trim()}
 return w?{w,s}:null}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-say]');if(b){e.preventDefault();e.stopPropagation();speak([{text:b.dataset.say,voice:b.dataset.v||CFG.accent}],{rate:RATE(b.dataset.slow)});return}
 const c=e.target.closest('.en');const pop=$('#pop');
 if(c&&!document.body.classList.contains('exam')&&!e.target.closest('button,label,a,summary')&&!String(getSelection())){const w=wordAt(e.clientX,e.clientY);if(w){pop.hidden=false;pop.innerHTML=`<div class="row sp"><b style="font-size:20px">${esc(w.w)}</b><button class="saybtn" data-x aria-label="Tutup">Tutup</button></div><div class="row" style="margin-top:6px"><button class="saybtn" data-say="${esc(w.w)}" data-v="uk">UK</button><button class="saybtn" data-say="${esc(w.w)}" data-v="us">US</button><button class="saybtn" data-say="${esc(w.w)}" data-slow="1">Pelan</button><button class="saybtn" data-say="${esc(w.s)}">Kalimat</button><button class="saybtn" data-say="${esc(w.s)}" data-slow="1">Kalimat pelan</button></div>`;return}}
 if(!e.target.closest('#pop')||e.target.closest('[data-x]'))pop.hidden=true},true);
/* ---------- grafik ---------- */
const SC=['var(--g1)','var(--g2)','var(--g3)','var(--g4)'];
function nice(m){const p=10**Math.floor(Math.log10(m));for(const k of [1,1.5,2,2.5,3,4,5,6,8,10])if(k*p>=m)return k*p}
function chart(c){
 const leg=c.series&&c.series.length>1?`<div class="legend">${c.series.map((s,i)=>`<span><i style="background:${SC[i]}"></i>${s[0]}</span>`).join('')}</div>`:'';
 const tbl=c.series?`<details><summary>Lihat sebagai tabel</summary><div class="scrollx"><table><tr><th></th>${c.x.map(x=>`<th class="r">${x}</th>`).join('')}</tr>${c.series.map(s=>`<tr><td>${s[0]}</td>${s[1].map(v=>`<td class="r">${v==null?'–':v}</td>`).join('')}</tr>`).join('')}</table></div></details>`:'';
 const head=`<p><b>${c.title}</b>${c.unit?` <span class="muted">(${c.unit})</span>`:''}</p>`;
 if(c.k==='mixed')return c.parts.map(chart).join('');
 if(c.k==='table')return `${head}<div class="scrollx"><table><tr>${c.head.map((h,i)=>`<th${i?' class="r"':''}>${h}</th>`).join('')}</tr>${c.rows.map(r=>`<tr>${r.map((h,i)=>`<td${i?' class="r"':''}>${h}</td>`).join('')}</tr>`).join('')}</table></div>`;
 if(c.k==='process')return `${head}<ol>${c.steps.map(s=>`<li class="en" lang="en">${s}</li>`).join('')}</ol><p class="muted">${c.note||''}</p>`;
 if(c.k==='svg')return `${head}<div class="chart">${c.svg}</div>`;
 const W=360,H=230,L=38,R=10,T=12,B=30;
 if(c.k==='pie'){return `${head}<div class="chart"><svg viewBox="0 0 360 ${c.pies.length>2?380:200}" role="img" aria-label="${c.title}">${c.pies.map((p,k)=>{let a=-Math.PI/2;const cx=c.pies.length===1?180:k%2?270:90,cy=100+(k/2|0)*190,sum=p[1].reduce((x,y)=>x+y);return `<text x="${cx}" y="${cy+90}" text-anchor="middle" font-weight="700">${p[0]}</text>`+p[1].map((v,i)=>{const b=a+v/sum*2*Math.PI,lg=b-a>Math.PI?1:0,m=(a+b)/2,P=(t,r)=>`${(cx+Math.cos(t)*r).toFixed(1)} ${(cy-8+Math.sin(t)*r).toFixed(1)}`;const o=`<path d="M${P(a,0)}L${P(a,72)}A72 72 0 ${lg} 1 ${P(b,72)}Z" fill="${SC[i]}" stroke="var(--chart)" stroke-width="2"><title>${c.cats[i]}: ${v}%</title></path>`+(()=>{const [x,y]=P(m,86).split(' ');return `<text x="${x}" y="${+y+4}" text-anchor="middle">${v}%</text>`})();a=b;return o}).join('')}).join('')}</svg></div><div class="legend">${c.cats.map((s,i)=>`<span><i style="background:${SC[i]}"></i>${s}</span>`).join('')}</div>`}
 const mx=c.max||nice(Math.max(...c.series.flatMap(s=>s[1])));const mn=c.min||0,Y=v=>T+(H-T-B)*(1-(v-mn)/(mx-mn));let g='';
 for(let i=0;i<=4;i++){const v=mn+(mx-mn)*i/4;g+=`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)"/><text class="t2" x="${L-5}" y="${Y(v)+4}" text-anchor="end">${+v.toFixed(1)}</text>`}
 const n=c.x.length,iw=W-L-R;
 if(c.k==='line'){const X=i=>L+14+(iw-28)*(n>1?i/(n-1):.5);const st=Math.ceil(n/6);c.x.forEach((x,i)=>{if(i%st===0||i===n-1&&i%st>st/2)g+=`<text class="t2" x="${X(i)}" y="${H-9}" text-anchor="middle">${x}</text>`});
  c.series.forEach((s,k)=>{g+=`<polyline fill="none" stroke="${SC[k]}" stroke-width="2" stroke-linejoin="round" points="${s[1].map((v,i)=>v==null?'':X(i)+','+Y(v)).filter(Boolean).join(' ')}"/>`+s[1].map((v,i)=>v==null?'':`<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="${SC[k]}" stroke="var(--chart)" stroke-width="2"><title>${s[0]} · ${c.x[i]}: ${v}</title></circle>`).join('')})}
 else{const gw=iw/n,m=c.series.length,bw=Math.min(24,(gw-12)/m-2);c.x.forEach((x,i)=>{g+=`<text class="t2" x="${L+gw*(i+.5)}" y="${H-9}" text-anchor="middle">${x}</text>`;c.series.forEach((s,k)=>{const v=s[1][i],x0=L+gw*(i+.5)-(bw+2)*m/2+k*(bw+2),y=Y(v),h=H-B-y,r=Math.min(4,h);g+=`<path d="M${x0} ${H-B}V${y+r}q0 ${-r} ${r} ${-r}h${bw-2*r}q${r} 0 ${r} ${r}V${H-B}z" fill="${SC[k]}"><title>${s[0]} · ${x}: ${v}</title></path>`+(m===1?`<text x="${x0+bw/2}" y="${y-4}" text-anchor="middle">${v}</text>`:'')})})}
 return `${head}<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.title}">${g}</svg></div>${leg}${tbl}`}
/* ---------- soal ---------- */
const FIX={tfng:['TRUE','FALSE','NOT GIVEN'],ynng:['YES','NO','NOT GIVEN']};
const norm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[$£€]/g,'').replace(/(\d),(?=\d{3})/g,'$1').replace(/(\d):(\d)/g,'$1.$2').replace(/[-–/]/g,' ').replace(/[.,!?;"]+(?=\s|$)/g,'').replace(/\s+/g,' ').trim();
const gapOK=(a,v)=>a.some(x=>norm(x)===norm(v));
const ansText=it=>it.kind==='gap'?it.a.join(' / '):it.kind==='multi'?it.a.map(i=>it.opts[i]).join(' + '):it.opts[it.a];
const WL=n=>`Tulis ${n} untuk tiap jawaban.`;
/* buat tampilan satu soal; mengembalikan {el,val,set,grade} */
function qView(it,n,{auto,onchange}={}){
 const e=el(`<div class="q" id="q${n}"><div><b>${n}.</b> <span class="en" lang="en">${it.q}</span></div></div>`);let v=null,locked=false;const ch=()=>onchange&&onchange(v);
 const max=it.kind==='multi'?it.a.length:1;
 if(it.kind==='gap'){const i=el(`<input class="gap" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" aria-label="Jawaban ${n}" placeholder="Ketik jawaban">`);i.oninput=()=>{v=i.value;ch()};i.onkeydown=k=>{if(k.key==='Enter'&&auto)auto()};e.append(i)}
 else if(it.kind==='sel'){const s=el(`<select aria-label="Jawaban ${n}" style="margin-top:6px"><option value="">Pilih…</option>${it.opts.map((o,i)=>`<option value="${i}">${strip(o)}</option>`).join('')}</select>`);s.onchange=()=>{v=s.value===''?null:+s.value;ch()};e.append(s)}
 else{const ord=it.fixed?it.opts.map((_,i)=>i):it.ord||(it.ord=shuffle(it.opts.map((_,i)=>i)));if(it.kind==='multi')v=[];ord.forEach(i=>{const b=el(`<button type="button" class="opt" data-i="${i}">${it.opts[i]}</button>`);b.onclick=()=>{if(locked)return;if(it.kind==='multi'){if(v.includes(i))v=v.filter(x=>x!==i);else if(v.length<max)v=[...v,i];else return toast(`Pilih ${max} saja.`)}else v=i;paint();ch();if(auto&&it.kind==='mcq')auto()};e.append(b)})}
 const paint=()=>$$('.opt',e).forEach(b=>{const on=it.kind==='multi'?v.includes(+b.dataset.i):v===+b.dataset.i;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
 return{it,el:e,max,val:()=>v,set(x){if(x==null)return;v=x;const i=$('input.gap,select',e);if(i)i.value=x;paint()},focus(){const i=$('input.gap',e);i&&i.focus({preventScroll:true})},
  score(){if(it.kind==='gap')return v&&gapOK(it.a,v)?1:0;if(it.kind==='multi')return v.filter(x=>it.a.includes(x)).length;return v===it.a?1:0},
  mine(){return v==null||v===''||(Array.isArray(v)&&!v.length)?'(kosong)':it.kind==='gap'?v:it.kind==='multi'?v.map(i=>strip(it.opts[i])).join(' + '):strip(it.opts[v])},
  grade(){locked=true;const s=this.score(),ok=s===max;$$('input,select',e).forEach(i=>i.disabled=true);$$('.opt',e).forEach(b=>{const i=+b.dataset.i,r=it.kind==='multi'?it.a.includes(i):it.a===i;b.classList.remove('on');if(r)b.classList.add('good');else if(it.kind==='multi'?v.includes(i):v===i)b.classList.add('bad')});
   e.append(el(`<div class="fb ${ok?'good':'bad'}" role="status"><b class="v">${ok?'Benar.':s?`Benar ${s} dari ${max}.`:'Belum tepat.'}</b> ${ok&&it.kind!=='gap'?'':`Jawaban: <b class="en" lang="en">${ansText(it).replace(/\.$/,'')}</b>. `}${md(it.ex||'')}</div>`));return s}}}
/* ---------- catatan belajar ---------- */
const ST={done:LS.get('done',{}),wrong:LS.get('wrong',{}),stat:LS.get('stat',{}),days:LS.get('days',{}),log:LS.get('log',[])};
function record(v){const it=v.it,s=v.score(),ok=s===v.max,k=it.skill+'|'+it.type;const t=ST.stat[k]||(ST.stat[k]=[0,0]);t[0]+=s;t[1]+=v.max;ST.days[dkey()]=(ST.days[dkey()]||0)+v.max;
 if(it.id&&!it.gen){ST.done[it.id]=1;if(ok)delete ST.wrong[it.id];else ST.wrong[it.id]=(ST.wrong[it.id]||0)+1}
 if(!ok){ST.log.unshift({d:dkey(),s:it.skill,t:it.type,q:strip(it.q).slice(0,220),m:v.mine().slice(0,120),a:strip(ansText(it)).slice(0,160),e:strip(md(it.ex||'')).slice(0,260),n:''});ST.log.length=Math.min(ST.log.length,300)}
 if(typeof addXP==='function')addXP(s*3+1);clearTimeout(record.t);record.t=setTimeout(flush,250);return s}
function flush(){for(const k in ST)LS.set(k,ST[k])}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
function touchDay(){ST.days[dkey()]=ST.days[dkey()]||1;flush()}
function streak(){let n=0,d=new Date();if(!ST.days[dkey(d)])d.setDate(d.getDate()-1);while(ST.days[dkey(d)]){n++;d.setDate(d.getDate()-1)}return n}
