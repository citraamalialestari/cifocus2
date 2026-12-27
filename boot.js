/* © 2026 CAL · IELTS Cifocus · Semua hak dilindungi. Lihat LICENSE. */
'use strict';
$('#hl').addEventListener('pointerdown',e=>e.preventDefault());$('#hl').addEventListener('click',hilite);
(()=>{const h=new Date().getHours(),s=streak();$('#spg').textContent=(h<4?'Selamat malam':h<11?'Selamat pagi':h<15?'Selamat siang':h<18?'Selamat sore':'Selamat malam')+(s?` · ${s} hari beruntun`:'');const sp=$('#splash'),mt=$('meta[name=theme-color]');mt.content=document.documentElement.dataset.theme==='dark'?'#16302f':'#e4ecc9';let gone=0;const bye=()=>{if(gone)return;gone=1;sp.classList.add('off');theme();setTimeout(()=>sp.remove(),650)};sp.onclick=bye;setTimeout(bye,2300)})();
need(...(CFG.lang==='id'?['en']:CFG.lang==='en'?['en','bhs']:['en','dunia','bhs'])).catch(()=>{}).then(()=>{if(D.en){pakaiDunia();trNode(document.body)}go()});
if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(e=>console.warn('SW',e)));
