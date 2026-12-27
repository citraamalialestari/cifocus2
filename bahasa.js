/* © 2026 CAL · IELTS Cifocus · Semua hak dilindungi. Lihat LICENSE. */
'use strict';
/* Materi, soal, dan pembahasan selalu bahasa Inggris. Menu, keterangan, petunjuk, dan arti kata mengikuti bahasa pilihan pengguna. */
const EN=true,IDN=CFG.lang==='id';document.documentElement.lang=CFG.lang;
const trH=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c}return(a>>>0).toString(36)+(b>>>0).toString(36).slice(-3)};
let trP=null;const trC=new Map();
function tr(s){if(!EN||!D.en||!s)return s;const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/),k=m[2].replace(/\s+/g,' ');if(k==='∅')return'';if(!/[a-z]/i.test(k)||k.length>600)return s;
 if(!trC.has(k))trC.set(k,tr1(k));const o=trC.get(k);return o===k?s:m[1]+o+m[3]}
function tr1(k){const U=D.en.ui;if(Object.hasOwn(U,k))return U[k];const lp=k.match(/^([.,;·] )(.+)$/);if(lp&&!Object.hasOwn(U,k)){const z=tr1(lp[2]);if(z!==lp[2])return lp[1]+z}
 trP=trP||Object.entries(U).filter(([a])=>a.includes('*')).sort((a,b)=>b[0].replace(/\*/g,'').length-a[0].replace(/\*/g,'').length).map(([a,b])=>[new RegExp('^'+a.replace(/[.?+^$()|[\]{}\\]/g,'\\$&').replace(/\*/g,'(.*?)')+'$'),b]);
 for(const [r,b] of trP){const m=k.match(r);if(m)return b.replace(/\$(\d)/g,(_,i)=>tr(m[i]))}
 return k}
/* bahasa selain Indonesia dan Inggris: timpa teks antarmuka saja */
function pakaiDunia(){if(CFG.lang==='id'){D.en.ui=Object.fromEntries(D.en.mat.map(k=>[k,D.en.ui[k]]));return}const W=D.dunia,v=W&&W[CFG.lang];if(!v)return;const U=D.en.ui;W.k.forEach((k,i)=>U[k]=v[i]);for(const g of['pagi','siang','sore','malam']){const t=U['Selamat '+g];U['Selamat '+g+'!']=t+'!';U['Selamat '+g+', *!']=t+', $1!'}
 U['Kabar Terbaru']=U['Kabar terbaru'];U['Profil dan pengaturan']=U['Profil & pengaturan'];U['Akurasi']=U['akurasi'];U['* · * hari beruntun']='$1 · $2 '+U['hari beruntun'];U['· * hari beruntun']='· $1 '+U['hari beruntun'];U['Tantangan harian *']=U['Tantangan harian']+' $1';U['← Arena']='← Arena';U['Kolokasi:']=U['Kolokasi']+':';U['Artinya: *']=U['Artinya:']+' $1';for(const k of['Teks mengatakan hal yang sama','Teks mengatakan kebalikannya','Teks tidak memberi tahu'])U[k+' → *']=U[k]+' → $1';U['Sumber resmi:']=U['Sumber resmi:']}
if(EN){
 /* data */
 const walk=(x)=>{for(const i in x){const v=x[i];if(typeof v==='string'){const e=v.length>3&&D.en.t[trH(v)];if(e)x[i]=e}else if(v&&typeof v==='object')walk(v)}};
 const col=(s,f)=>lines(s).map((r,i)=>f(r,i).join('|')).join('\n'),IDM={},NO='∅';
 const voc=()=>{const V=D.vocab,F=D.en.def,put1=(k,c)=>{const d=F[k].split('|');return(r,i)=>{(IDM[d[i]]=IDM[d[i]]||[]).push(r[c]);r[c]=d[i];return r}};
  for(const k in V.topics)V.topics[k].w=col(V.topics[k].w,put1(k,2));V.awl=col(V.awl,put1('awl',2));V.phr=col(V.phr,put1('phr',1));V.idiom=col(V.idiom,put1('idiom',1));
  const P={'sebab-akibat':'cause and effect',contoh:'example',memudahkan:'make easier',mencegah:'prevent',masalah:'a problem','kira-kira':'approximately',aturan:'a rule'};
  V.pairs=col(V.pairs,r=>{r[0]=r[0].replace(/\((.*?)\)/,(m,a)=>`(${P[a]||a})`);r[2]=NO;return r})};
 let nK=0,vd=0;const need1=need;
 const fixD=()=>{const K=Object.keys(D).length;if(K===nK)return;nK=K;for(const k in D)if(!['en','proq','pro','dunia'].includes(k)&&!(k==='news'&&CFG.lang==='id'))if(typeof D[k]==='object')walk(D[k]);
  if(!IDN&&D.vocab&&D.vocab2&&!vd){vd=1;voc()}
  if(D.arena&&!D.arena.en){D.arena.en=1;D.arena.errors=col(D.arena.errors,r=>{const e=D.en.t[trH(r[1])];if(e)r[1]=e;return r})}
  if(!IDN&&typeof D.family==='string'&&!D.famEn){D.famEn=1;D.family=col(D.family,r=>{r[4]=NO;return r})}
  if(!IDN&&typeof D.collo==='string'&&!D.colEn){D.colEn=1;D.collo=col(D.collo,r=>{r[2]=NO;return r})}};
 need=async(...a)=>{const r=await need1(...a);if(D.en)fixD();return r};
 /* pengecoh kosakata: tetap memakai arti aslinya supaya tidak ada dua jawaban yang sama-sama benar */
 const clash1=clash,STOP=new Set('something someone people person that with from more make into very part being which used having things thing another their when made what this other between time number group without become give large place money after against'.split(' ')),tk=s=>s.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>3&&!STOP.has(x));
 if(!IDN)clash=(a,b)=>{if(a===NO||b===NO)return false;if(a===b)return true;const A=tk(a);if(tk(b).some(x=>A.includes(x)))return true;return(IDM[a]||[]).some(x=>(IDM[b]||[]).some(y=>x===y||clash1(x,y)))};
 if(!IDN)fixItem=x=>{const c=s=>typeof s==='string'?s.replace(/ ?<span class="muted">\(∅\)<\/span>/g,'').replace(/ = ∅/g,'').replace(/ \(∅\)/g,'').replace(/^Arti <b>(.*?)<\/b>( \(.*?\))?\?/,(m,a,b)=>D.en.ui['@arti'].replace('$1',`<b>${a}</b>${b||''}`)).replace(/^Bentuk <b>(.*?)<\/b> dari (.*)$/,(m,a,b)=>D.en.ui['@bentuk'].replace('$1',`<b>${a}</b>`).replace('$2',b)):s;x.q=c(x.q);x.ex=c(x.ex);return x};
 if(!IDN)for(const k of ['fam','collo','pairs']){const f=W[k];if(f)W[k]=async(...a)=>{const r=await f(...a);$$('tr',a[0]).forEach(t=>t.lastElementChild.remove());return r}}
 /* antarmuka */
 const SK1=':not(html)[lang=en],.en,textarea,script,style,#pn,[data-raw]',AT=['aria-label','placeholder','title','alt'];
 const one=n=>{const p=n.parentElement;if(!p||p.closest(SK1))return;const v=n.nodeValue;if(!v||!v.trim())return;const t=tr(v);if(t!==v)n.nodeValue=t};
 const attr=e=>{for(const a of AT){const v=e.getAttribute&&e.getAttribute(a);if(v){const t=tr(v);if(t!==v)e.setAttribute(a,t)}}};
 window.trNode=n=>{if(n.nodeType===3)return one(n);if(n.nodeType!==1)return;const w=document.createTreeWalker(n,5);let x=n;while(x){x.nodeType===3?one(x):attr(x);x=w.nextNode()}};
 new MutationObserver(L=>{for(const m of L){if(m.type==='characterData')one(m.target);else if(m.type==='attributes')attr(m.target);else m.addedNodes.forEach(trNode)}}).observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:AT});
 const cf=window.confirm.bind(window);window.confirm=s=>cf(tr(s))}
