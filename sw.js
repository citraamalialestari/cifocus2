/* © 2026 CAL · IELTS Cifocus · Semua hak dilindungi. Lihat LICENSE. */
/* Cache khusus aplikasi ini. Hanya menghapus cache berawalan "ielts2-", jadi aplikasi lain di akun yang sama aman. */
const CACHE='ielts2-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./app.css','./core.js','./bank.js','./pages.js','./sim.js','./boot.js',
'./data-news.js','./data-start.js','./data-lis.js','./data-rea.js','./data-wri.js','./data-spk.js','./data-lang.js','./data-day.js','./data-vocab.js','./data-grammar.js','./data-skillq.js','./data-mini.js','./data-reading.js','./data-listening.js','./data-reading2.js','./data-listening2.js','./data-mini2.js','./data-reading3.js','./data-listening3.js','./data-vocab2.js','./data-wri2.js','./data-arena.js','./arena.js','./art.js','./bahasa.js','./profil.js','./data-en.js','./data-pro.js','./data-dunia.js','./hutan.js','./hutan.css','./data-story.js','./data-lang2.js','./data-more.js','./data-spk2.js','./data-wri3.js','./kelas.js','./kelas.css','./data-kelas.js','./data-bhs.js',
'./icon-180.png','./icon-192.png','./icon-512.png','./maskable-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ielts2-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* tampilkan dari cache dulu, lalu perbarui diam-diam untuk pembukaan berikutnya */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):null);const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
