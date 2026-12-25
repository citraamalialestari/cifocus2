'use strict';
const SK={listening:'Listening',reading:'Reading',writing:'Writing',speaking:'Speaking',grammar:'Grammar',vocab:'Kosakata'};
const TY={form:'Form/note/table completion',mcq:'Pilihan ganda',multi:'Pilih dua jawaban',match:'Matching',map:'Label peta/denah',sentence:'Sentence completion',short:'Short answer',phone:'Nomor telepon',price:'Harga & angka',date:'Tanggal & waktu',spell:'Ejaan nama',distract:'Koreksi diri (distraktor)',
tfng:'True/False/Not Given',ynng:'Yes/No/Not Given',headings:'Matching headings',matchinfo:'Matching information',features:'Matching features',endings:'Matching sentence endings',summary:'Summary completion',note:'Note completion',table:'Table completion',flow:'Flow-chart completion',diagram:'Diagram label',
arti:'Arti kata',kata:'Kata dari arti',gap:'Isi kalimat',ketik:'Ketik katanya',awl:'Academic Word List',phr:'Phrasal verb',reg:'Santai ↔ Akademik',colloc:'Kolokasi',
cond:'Kondisional',pass:'Passive',rel:'Relative clause',inv:'Inversion',cleft:'Cleft sentence',part:'Participle clause',art:'Article & plural',tense:'Tense & agreement',prep:'Preposisi',link:'Kata penghubung',idiom:'Idiom Speaking',trend:'Bahasa tren (Task 1)',task:'Strategi & kriteria',over:'Overview Task 1',thesis:'Thesis & topic sentence',resp:'Menjawab & memperluas',stress:'Word stress'};
/* baris data ringkas => soal */
function mkItem(skill,id,t,row,g={}){
 const base={id,skill,type:t,q:row[0]};
 if(FIX[t])return{...base,kind:'mcq',fixed:1,opts:FIX[t],a:{T:0,Y:0,F:1,N:1,NG:2}[row[1]],ex:row[2]};
 if(g.opts)return{...base,kind:'sel',opts:g.opts,a:typeof row[1]==='string'&&row[1].length===1?row[1].charCodeAt(0)-65:row[1],ex:row[2]};
 if(Array.isArray(row[1]))return{...base,kind:Array.isArray(row[2])?'multi':'mcq',opts:row[1],a:row[2],ex:row[3]};
 return{...base,kind:'gap',a:row[1].split('|'),ex:row[2]}}
function parseSet(s,skill){let k=0;return s.groups.map(g=>({...g,items:g.items.map(r=>mkItem(skill,s.id+'.'+(++k),g.t,r,g))}))}
const setMax=gs=>gs.reduce((n,g)=>n+g.items.reduce((m,i)=>m+(i.kind==='multi'?i.a.length:1),0),0);
/* kosakata */
const lines=s=>s.trim().split('\n').map(l=>l.trim()).filter(Boolean).map(l=>l.split('|').map(x=>x.trim()));
const vw=r=>({w:r[0],p:r[1],m:r[2],c:r[3],s:r[4],a:r[5]});
const toks=m=>m.toLowerCase().split(/[^a-z]+/).filter(x=>x.length>3);
let clash=(a,b)=>{const A=toks(a);return toks(b).some(x=>A.some(y=>x===y||x.length>4&&y.length>4&&(x.includes(y)||y.includes(x))))};
function distract(list,me,key,n=3){const same=list.filter(x=>x.w!==me.w&&x.p===me.p&&!clash(x.m,me.m)),rest=list.filter(x=>x.w!==me.w&&!clash(x.m,me.m));const out=[],seen=new Set([me[key]]);for(const x of [...shuffle(same),...shuffle(rest)]){if(seen.has(x[key]))continue;seen.add(x[key]);out.push(x);if(out.length===n)break}return out}
const blank=(s,w)=>{const r=new RegExp('\\b'+w.replace(/[-]/g,'\\-')+'\\b','i');return r.test(s)?s.replace(r,'_____'):null};
function vocabItems(){
 const all=[],topics=Object.entries(D.vocab.topics);const L=topics.flatMap(([k,t])=>lines(t.w).map(r=>({...vw(r),k})));
 L.forEach(x=>{const ex=()=>`[[${x.w}]] (${x.p}) = ${x.m}. Kolokasi: [[${x.c}]].`,b={skill:'vocab',topic:x.k};
  const lazy=(id,type,f)=>all.push({id,skill:'vocab',type,topic:x.k,make:()=>({...b,id,type,...f()})});
  lazy('v.'+x.w+'.1','arti',()=>({kind:'mcq',q:`Arti <b>${x.w}</b> (${x.p})?`,opts:[x.m,...distract(L,x,'m').map(d=>d.m)],a:0,ex:ex()}));
  lazy('v.'+x.w+'.2','kata',()=>({kind:'mcq',q:`Kata Inggris untuk “${x.m}” (${x.p})?`,opts:[x.w,...distract(L,x,'w').map(d=>d.w)],a:0,ex:ex()}));
  const ga=blank(x.a,x.w);if(ga)lazy('v.'+x.w+'.3','gap',()=>({kind:'mcq',q:`${ga} <span class="muted">(${x.m})</span>`,opts:[x.w,...distract(L,x,'w').map(d=>d.w)],a:0,ex:ex()}));
  const gs=blank(x.s,x.w);if(gs)lazy('v.'+x.w+'.4','ketik',()=>({kind:'gap',q:`${gs} <span class="muted">(${x.m}; mulai dengan “${x.w[0]}”, ${x.w.length} karakter)</span>`,a:[x.w],ex:ex()}));
 });
 const A=lines(D.vocab.awl).map(r=>({w:r[0],p:r[1],m:r[2]}));
 A.forEach(x=>{all.push({id:'a.'+x.w+'.1',skill:'vocab',type:'awl',make:()=>({id:'a.'+x.w+'.1',skill:'vocab',type:'awl',kind:'mcq',q:`Arti <b>${x.w}</b> (${x.p})?`,opts:[x.m,...distract(A,x,'m').map(d=>d.m)],a:0,ex:`[[${x.w}]] = ${x.m}.`})});
  all.push({id:'a.'+x.w+'.2',skill:'vocab',type:'awl',make:()=>({id:'a.'+x.w+'.2',skill:'vocab',type:'awl',kind:'mcq',q:`Kata akademik untuk “${x.m}” (${x.p})?`,opts:[x.w,...distract(A,x,'w').map(d=>d.w)],a:0,ex:`[[${x.w}]] = ${x.m}.`})})});
 for(const TT of ['phr','idiom']){const P=lines(D.vocab[TT]).map(r=>({w:r[0],p:'v',m:r[1],s:r[2]}));
 P.forEach(x=>{const e=`[[${x.w}]] = ${x.m}. Contoh: [[${x.s.replace(/[{}]/g,'')}]]`,b=(n,o)=>{const id=TT[0]+'.'+x.w+'.'+n;all.push({id,skill:'vocab',type:TT,make:()=>({id,skill:'vocab',type:TT,ex:e,...o()})})};
  b(1,()=>({kind:'mcq',q:`Arti <b>${x.w}</b>?`,opts:[x.m,...distract(P,x,'m').map(d=>d.m)],a:0}));
  b(2,()=>({kind:'mcq',q:`${TT==='phr'?'Phrasal verb':'Idiom'} untuk “${x.m}”?`,opts:[x.w,...distract(P,x,'w').map(d=>d.w)],a:0}));
  b(3,()=>({kind:'gap',q:`${x.s.replace(/\{.*?\}/,'_____')} <span class="muted">(${x.m}; mulai dengan “${x.w.split(' ')[0]} …”)</span>`,a:[x.s.match(/\{(.*?)\}/)[1]]}))})}
 const R=lines(D.vocab.pairs).map(r=>({w:r[1],c:r[0],p:'x',m:r[2]}));
 R.forEach(x=>{const e=`Santai: [[${x.c}]] → akademik: [[${x.w}]] (${x.m}).`,b=(n,o)=>{const id='r.'+x.w+'.'+n;all.push({id,skill:'vocab',type:'reg',make:()=>({id,skill:'vocab',type:'reg',ex:e,...o()})})};
  b(1,()=>({kind:'mcq',q:`Padanan akademik untuk <b>${x.c}</b>?`,opts:[x.w,...distract(R,x,'w').map(d=>d.w)],a:0}));
  b(2,()=>({kind:'mcq',q:`Bentuk santai dari <b>${x.w}</b>?`,opts:[x.c,...distract(R,x,'c').map(d=>d.c)],a:0}))});
 return all}
const plain=(arr,skill,pre)=>arr.map((r,i)=>mkItem(skill,pre+(i+1),r[0],r.slice(1)));
function miniItems(sets,skill){return sets.flatMap(s=>s.i.map((r,k)=>({...mkItem(skill,s.id+'.'+(k+1),r[0],r.slice(1)),ctx:s.p?`<div class="passage" >${s.p.split('\n').map(p=>`<p class="en" lang="en">${p}</p>`).join('')}</div>`:null,audio:s.s?{s:s.s,cast:s.cast}:null})))}
let BANK=null;
async function bank(){if(BANK)return BANK;await need('vocab','grammar','mini','skillq');BANK=[...miniItems(D.mini.reading,'reading'),...miniItems(D.mini.listening,'listening'),...plain(D.grammar.items,'grammar','g'),...plain(D.skillq.writing,'writing','w'),...plain(D.skillq.speaking,'speaking','s'),...vocabItems()];return BANK}
let fixItem=x=>x;const real=i=>fixItem(i.make?i.make():{...i,ord:null});
/* ---------- generator Listening: acak setiap kali ---------- */
const DG=['oh','one','two','three','four','five','six','seven','eight','nine'];
const T1=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'],T2=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
const n2w=n=>n<20?T1[n]||'zero':n<100?T2[n/10|0]+(n%10?'-'+T1[n%10]:''):n<1000?T1[n/100|0]+' hundred'+(n%100?' and '+n2w(n%100):''):n2w(n/1000|0)+' thousand'+(n%1000?(n%1000<100?' and ':' ')+n2w(n%1000):'');
const ORD=['','first','second','third','fourth','fifth','sixth','seventh','eighth','ninth','tenth','eleventh','twelfth','thirteenth','fourteenth','fifteenth','sixteenth','seventeenth','eighteenth','nineteenth','twentieth','twenty-first','twenty-second','twenty-third','twenty-fourth','twenty-fifth','twenty-sixth','twenty-seventh','twenty-eighth','twenty-ninth','thirtieth','thirty-first'];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'],MD=[31,28,31,30,31,30,31,31,30,31,30,31];
const spellSay=s=>{const u=s.toUpperCase().split('');const o=[];for(let i=0;i<u.length;i++){if(u[i]===u[i+1]&&/[A-Z]/.test(u[i])){o.push('double '+u[i]);i++}else o.push(/\d/.test(u[i])?DG[+u[i]]:u[i])}return o.join(', ')};
const phoneSay=s=>{const a=s.split('');const o=[];for(let i=0;i<a.length;i++){if(a[i]===' '){o.push('|');continue}if(a[i]===a[i+1]){o.push('double '+DG[+a[i]]);i++}else o.push(DG[+a[i]])}return o.join(' ').replace(/ \| /g,', ')};
const NM=['Hargreaves','Whitlock','Pemberton','Ellwood','Mackenzie','Gallagher','Fairweather','Lockhart','Brennan','Thackery','Willoughby','Ashcroft','Kavanagh','Pettigrew','Hollis','Drummond','Sinclair','Abernethy','Cresswell','Marriott','Rowntree','Vickers','Jessop','Tillman','Quigley','Bannister','Yardley','Garrett','Moffatt','Dunnett'],STR=['Mayfield','Harrow','Bellview','Cranmore','Dunstan','Everett','Foxley','Greenacre','Hazelwood','Ivybridge','Juniper','Kestrel','Larkspur','Millbrook','Netherby','Orchard'];
const vv=()=>pick([['ukf','ukm'],['ukm','ukf'],['usf','ukm'],['auf','ukm'],['ukf','usm']]);
function gen(type){const [a,b]=vv(),cast={A:a,B:b};let s,q,ans,ex,k=type;
 if(type==='phone'){let n;do n='07'+Array.from({length:9},()=>ri(0,9)).join('');while(/(\d)\1\1/.test(n));const f=n.slice(0,5)+' '+n.slice(5,8)+' '+n.slice(8);s=`A: ${pick(['Could I take a contact number?',"What's the best number to reach you on?",'And your mobile number, please?'])}\nB: ${pick(["Sure, it's","It's",'Of course.'])} ${phoneSay(f)}.`;q='Contact number: _____';ans=[f,n];ex=`Dibaca per angka: ${phoneSay(f)}. Ingat “double” berarti angka dobel dan “oh” berarti 0.`}
 else if(type==='spell'){const pl=Math.random()<.35,w=pl?pick(STR):pick(NM);s=pl?`A: What's the name of the street?\nB: It's ${w} ${pick(['Road','Lane','Avenue'])}. That's ${spellSay(w)}.`:`A: ${pick(['Could I have your surname, please?','And who is the booking for?'])}\nB: ${pick(['Yes, it\'s','The surname is'])} ${w}. That's ${spellSay(w)}.`;q=pl?'Street name: _____':'Surname: _____';ans=[w];ex=`Dieja ${spellSay(w)}. Bedakan bunyi A/E/I, G/J, B/V, M/N.`}
 else if(type==='price'){const r=ri(0,2);if(r===0){const p=ri(12,240),c=pick([25,50,75,99,45]);s=`A: How much does that come to?\nB: That'll be ${n2w(p)} pounds ${n2w(c)}.`;q='Total cost: £ _____';ans=[p+'.'+c];ex=`${n2w(p)} pounds ${n2w(c)} = £${p}.${c}.`}else if(r===1){const t=ri(13,19),u=(t%10)*10;const good=Math.random()<.5?t:u;s=`A: How many people are you expecting?\nB: I'd say about ${n2w(good)}. Yes, ${n2w(good)} people.`;q='Number of people: _____';ans=[String(good),n2w(good)];ex=`Jebakan -teen/-ty: ${n2w(t)} (tekanan di akhir) dan ${n2w(u)} (tekanan di awal). Jawaban: ${good}.`}else{const n=ri(11,98)*100+ri(1,99);s=`A: And do you have the membership number of the group?\nB: No, but I know there are ${n2w(n)} members in total.`;q='Total members: _____';ans=[String(n)];ex=`${n2w(n)} = ${n.toLocaleString('en-GB')}.`}}
 else if(type==='date'){if(Math.random()<.55){const m=ri(0,11),d=ri(1,MD[m]);s=pick([`A: When would you like to start?\nB: On the ${ORD[d]} of ${MON[m]}, if that's possible.`,`A: And the date of the event?\nB: It's ${MON[m]} the ${ORD[d]}.`]);q='Date: _____';const M=MON[m],o=d+(d%10===1&&d!==11?'st':d%10===2&&d!==12?'nd':d%10===3&&d!==13?'rd':'th');ans=[`${d} ${M}`,`${M} ${d}`,`${o} ${M}`,`${M} ${o}`,`${o} of ${M}`,`${d} ${M.slice(0,3)}`,`${d}/${m+1}`];ex=`${ORD[d]} = ${d}. Tulis bulan dengan kata dan huruf besar: ${d} ${M}.`}
  else{const h=ri(1,11),m=pick([15,30,45,10,20,40,50]);const say=m===15?`quarter past ${n2w(h)}`:m===30?`half past ${n2w(h)}`:m===45?`quarter to ${n2w(h+1)}`:m<30?`${n2w(m)} past ${n2w(h)}`:`${n2w(60-m)} to ${n2w(h+1)}`;s=`A: What time does the session begin?\nB: It starts at ${say}, so please arrive a little earlier.`;q='Starting time: _____';ans=[`${h}.${m}`,`${h} ${m}`];ex=`${say} = ${h}.${m}. Ingat “half past ${n2w(h)}” berarti lewat 30 menit, bukan “setengah ${n2w(h)}” seperti dalam bahasa Indonesia.`}}
 else{const r=ri(0,3);k='distract';if(r===0){const D1=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],[x,y]=shuffle(D1);s=`A: So shall we book you in for ${x}?\nB: ${x} would be good. Oh, wait, I'm working then. Could we make it ${y} instead?\nA: No problem, ${y} it is.`;q='Day of appointment: _____';ans=[y];ex=`${x} dibatalkan dengan “Oh, wait … instead”. Tulis jawaban terakhir yang disepakati: ${y}.`}
  else if(r===1){const x=ri(3,9)*10,y=x+pick([5,10,15]);s=`A: The ticket is ${n2w(y)} pounds, isn't it?\nB: It is normally, but members get a discount, so you'll only pay ${n2w(x)} pounds.`;q='Price for members: £ _____';ans=[String(x)];ex=`£${y} adalah harga biasa. Yang ditanya harga anggota: £${x}.`}
  else if(r===2){const [x,y]=shuffle([1,2,3,4,5,6,7,8,9]);s=`A: The meeting is in room ${n2w(x)}, right?\nB: It was, but it's been moved. You need room ${n2w(y)} now.`;q='Meeting room number: _____';ans=[String(y),n2w(y)];ex=`“It was, but it's been moved” membatalkan ${x}. Jawaban: ${y}.`}
  else{const [x,y,z]=shuffle(['bus','train','coach','taxi','ferry','tram']);s=`A: Will you travel by ${x}?\nB: I thought about the ${x}, and my brother suggested the ${z}, but in the end I've decided to take the ${y}.`;q='Transport chosen: _____';ans=[y];ex=`${x} dan ${z} hanya dipertimbangkan. “in the end I've decided” menandai jawaban: ${y}.`}}
 return{id:null,gen:1,skill:'listening',type:k,kind:'gap',q,a:ans,ex,audio:{s,cast}}}
const GENT=['phone','price','date','spell','distract'];
