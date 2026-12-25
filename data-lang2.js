D.lang2=1;
/* keluarga kata: verb|noun|adjective|adverb|arti */
D.family=`
decide|decision|decisive|decisively|memutuskan
succeed|success|successful|successfully|berhasil
create|creation|creative|creatively|menciptakan
compete|competition|competitive|competitively|bersaing
produce|production|productive|productively|menghasilkan
economise|economy|economic|economically|terkait ekonomi
analyse|analysis|analytical|analytically|menganalisis
benefit|benefit|beneficial|beneficially|memberi manfaat
harm|harm|harmful|harmfully|merugikan
persuade|persuasion|persuasive|persuasively|membujuk
depend|dependence|dependent|dependently|bergantung
rely|reliance|reliable|reliably|mengandalkan
vary|variety|various|variously|beragam
signify|significance|significant|significantly|berarti penting
strengthen|strength|strong|strongly|menguatkan
widen|width|wide|widely|melebarkan
deepen|depth|deep|deeply|memperdalam
lengthen|length|long|–|memanjangkan
simplify|simplicity|simple|simply|menyederhanakan
clarify|clarity|clear|clearly|memperjelas
solve|solution|solvable|–|memecahkan masalah
argue|argument|arguable|arguably|berpendapat
believe|belief|believable|believably|percaya
grow|growth|growing|–|tumbuh
lose|loss|lost|–|kehilangan
choose|choice|chosen|–|memilih
know|knowledge|knowledgeable|knowledgeably|mengetahui
prove|proof|proven|–|membuktikan
respond|response|responsive|responsively|menanggapi
employ|employment|employable|–|mempekerjakan
pollute|pollution|polluted|–|mencemari
consume|consumption|consumable|–|mengonsumsi
reduce|reduction|reduced|–|mengurangi
maintain|maintenance|maintainable|–|memelihara
expand|expansion|expansive|expansively|memperluas
destroy|destruction|destructive|destructively|menghancurkan
prevent|prevention|preventive|preventively|mencegah
differ|difference|different|differently|berbeda
impress|impression|impressive|impressively|membuat kagum
attract|attraction|attractive|attractively|menarik
educate|education|educational|educationally|mendidik
inform|information|informative|informatively|memberi tahu
explain|explanation|explanatory|–|menjelaskan
globalise|globalisation|global|globally|mendunia
threaten|threat|threatening|threateningly|mengancam
satisfy|satisfaction|satisfactory|satisfactorily|memuaskan
apply|application|applicable|–|menerapkan
assume|assumption|assumed|–|menganggap`;
/* kolokasi: pilihan pertama benar */
D.collo=`
make;do;give;put|_____ progress|membuat kemajuan
do;make;take;have|_____ research|melakukan penelitian
take;do;make;give|_____ responsibility for|bertanggung jawab atas
have;do;make;give|_____ an impact on|berdampak pada
pay;give out;do;put|_____ attention to|memperhatikan
raise;rise;lift;grow|_____ awareness|meningkatkan kesadaran
meet;touch;catch;fit|_____ a deadline|memenuhi tenggat
play;do;make;act|_____ a key role in|berperan penting dalam
gain;win up;earn up;do|_____ experience|mendapat pengalaman
break;cut;crack;tear|_____ the law|melanggar hukum
commit;do up;make;act|_____ a crime|melakukan kejahatan
draw;pull;paint;write|_____ a conclusion|menarik kesimpulan
pose;make up;put;say|_____ a threat to|menjadi ancaman bagi
strike;hit;beat;kick|_____ a balance|mencari keseimbangan
bridge;cross;jump;build|_____ the gap|menjembatani kesenjangan
heavy;strong;big;thick|_____ traffic|lalu lintas padat
strong;heavy;powerful;hard|_____ evidence|bukti kuat
heavy;strong;big;hard|_____ rain|hujan deras
deeply;strongly;heavily;highly|_____ rooted in|mengakar kuat
highly;strongly;deeply;heavily|_____ unlikely|sangat tidak mungkin
heavily;highly;deeply;strongly|rely _____ on|sangat bergantung pada
widely;largely;highly;deeply|_____ available|tersedia luas
bitterly;highly;heavily;widely|_____ disappointed|sangat kecewa
fierce;heavy;hard;thick|_____ competition|persaingan sengit
steady;strong;stable up;fixed|a _____ increase|kenaikan yang stabil
sharp;heavy;thick;hard|a _____ decline|penurunan tajam
vast;tall;high;long|the _____ majority|sebagian besar
common;usual;normal;general|_____ sense|akal sehat
public;people;common;crowd|_____ transport|transportasi umum
renewable;repeat;renewed;again|_____ energy|energi terbarukan
living;life;live;alive|cost of _____|biaya hidup
standard;level up;height;degree|_____ of living|taraf hidup
brain;head;mind;think|the _____ drain|hijrahnya tenaga ahli
tackle;fight up;hit;beat up|_____ a problem|mengatasi masalah
reach;arrive;come;get to at|_____ an agreement|mencapai kesepakatan
hold;keep up;grip;own|_____ a meeting|mengadakan rapat
face;look;see;eye|_____ difficulties|menghadapi kesulitan
lead;do;live up;go|_____ a healthy life|menjalani hidup sehat
broaden;wide;large;stretch out|_____ your horizons|memperluas wawasan
set;make up;do;lay|_____ a good example|memberi contoh yang baik
catch;take;grab;hold|_____ a cold|terkena flu
keep;hold;stay;put|_____ in touch|tetap berhubungan
save;win;gain up;spare up|_____ time|menghemat waktu
waste;lose up;throw;drop|_____ money on|membuang uang untuk
earn;win up;do;produce|_____ a living|mencari nafkah
fulfil;fill;full;complete up|_____ a dream|mewujudkan mimpi
face-to-face;eye-to-eye up;head-to-head up;front-to-front|_____ communication|komunikasi tatap muka
long-term;far-time;tall-term;wide-term|_____ consequences|akibat jangka panjang
rapid;quickly;fastly;speed|_____ growth|pertumbuhan pesat
vicious;angry;wild;evil|a _____ circle|lingkaran setan`;
D.lang.push(
{id:'fam',t:'Word formation',w:'fam',ex:'<p>Satu akar kata, empat bentuk. Ini cara tercepat melipatgandakan kosakata: tahu [[decide]] berarti selangkah lagi menguasai [[decision]], [[decisive]], dan [[decisively]]. Di Writing, mengubah kelas kata adalah parafrase yang paling aman.</p>',st:['Lihat posisi kata: setelah [[a/the]] biasanya noun, sebelum noun biasanya adjective.','Kenali akhiran noun: -tion, -ment, -ness, -ity, -ance.','Kenali akhiran adjective: -ive, -al, -ful, -able.','Tambahkan -ly untuk menerangkan verb atau adjective.'],sa:{en:'The city has grown rapidly. → There has been rapid growth in the city.',q:'Apa yang berubah?',a:'grown (verb) → growth (noun); rapidly → rapid',why:'Adverb ikut berubah menjadi adjective karena sekarang menerangkan noun.'},mi:['[[It is very benefit]] ✗ → [[It is very beneficial]]','[[a economic growth]] ✗ → [[economic growth]]','Tertukar [[economic]] (terkait ekonomi) dan [[economical]] (hemat).'],pr:[{h:'#/drill?s=vocab&t=family',l:'Latihan word formation'}]},
{id:'kolo',t:'Kolokasi',w:'collo',ex:'<p>Kata punya pasangan tetap. [[Heavy rain]] benar, [[strong rain]] terdengar aneh. Kolokasi yang wajar adalah ciri yang dicari di Lexical Resource mulai Band 7.</p>',st:['Catat kata bersama pasangannya, jangan sendirian.','Kelompokkan menurut kata kerja: [[make]], [[do]], [[take]], [[have]].','Saat membaca, garis bawahi pasangan yang menarik.','Pakai dua kolokasi baru dalam satu paragraf hari ini.'],sa:{en:'Schools play a key role in raising awareness of climate change.',q:'Ada berapa kolokasi?',a:'Dua: play a key role in, raise awareness of',why:'Keduanya wajar dan bisa dipakai di banyak topik.'},mi:['[[make a research]] ✗ → [[do research]]','[[say a lie]] ✗ → [[tell a lie]]','Menerjemahkan langsung: [[big rain]] ✗ → [[heavy rain]]'],pr:[{h:'#/drill?s=vocab&t=colloc',l:'Latihan kolokasi'}]},
{id:'hedge',t:'Hedging: menulis hati-hati',ex:'<p>Tulisan akademik jarang mengatakan [[always]] atau [[everyone]]. Hedging membatasi klaim supaya sesuai dengan bukti.</p><ul><li>Verb: [[may, might, tend to, appear to, suggest]]</li><li>Adverb: [[generally, largely, arguably, in most cases]]</li><li>Kuantitas: [[many, a considerable number of, the majority of]]</li></ul>',st:['Cari kata mutlak di tulisan Anda.','Tanya: benar untuk semua orang, di semua tempat?','Ganti dengan versi yang bisa Anda pertahankan.','Jangan berlebihan. Satu penanda per klaim cukup.'],sa:{en:'Social media makes teenagers unhappy. → Heavy use of social media may contribute to unhappiness among some teenagers.',q:'Apa yang membuat versi kedua lebih kuat?',a:'Heavy use, may contribute to, some',why:'Klaimnya lebih sempit, jadi lebih sulit dibantah.'},mi:['Hedging bertumpuk: [[It may possibly perhaps seem …]]','Ragu pada pendapat sendiri di kalimat posisi. Untuk posisi, tegaslah.'],pr:[{h:'#/drill?s=grammar&t=hedge',l:'Latihan hedging'}]},
{id:'quant',t:'Quantifier & pembanding',ex:'<p>[[many / few / fewer / a number of]] untuk yang terhitung. [[much / little / less / an amount of]] untuk yang tak terhitung.</p><p>[[few]] = hampir tidak ada (nada negatif). [[a few]] = ada beberapa (nada positif).</p>',st:['Tentukan bendanya terhitung atau tidak.','Pilih kelompok quantifier yang sesuai.','Untuk perbandingan, pakai [[far / much / slightly]] + komparatif.','Cek verb: [[a number of people are]], [[the number of people is]].'],sa:{en:'Few students failed, but a few asked for extra help.',q:'Apa bedanya [[few]] dan [[a few]] di sini?',a:'few = hampir tidak ada yang gagal; a few = ada beberapa yang meminta bantuan',why:'Satu huruf mengubah nadanya. Sering diuji di T/F/NG.'},mi:['[[much people]] ✗ → [[many people]]','[[more better]] ✗ → [[much better]]','[[most of students]] ✗ → [[most students]] atau [[most of the students]]'],pr:[{h:'#/drill?s=grammar&t=quant',l:'Latihan quantifier'}]});
