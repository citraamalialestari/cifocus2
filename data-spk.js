(()=>{
const L=s=>s.trim().split('\n').map(l=>l.split('|').map(x=>x.trim()));
const P1=L(`
Hometown|Where is your hometown?|What do you like most about it?|Has it changed much since you were a child?|Would you recommend it to visitors?
Home|Do you live in a house or a flat?|Which room do you spend most time in?|What would you change about your home?|Do you plan to live there for a long time?
Work|What do you do for work?|Why did you choose that job?|What is a typical day like for you?|Would you like to change your job in the future?
Studies|What do you study, or what did you study?|What did you enjoy most about it?|Do you prefer studying alone or with others?|What would you like to learn next?
Weather|What is the weather usually like where you live?|What kind of weather do you like best?|Does the weather affect your mood?|Have you ever lived in a place with a different climate?
Food|What kind of food do you enjoy?|Do you often try new dishes?|Is there any food you disliked as a child but like now?|Do you prefer eating at home or in restaurants?
Cooking|Do you cook often?|Who taught you to cook?|What dish would you like to learn?|Do you think everyone should be able to cook?
Music|What music do you listen to?|When do you usually listen to music?|Have you ever learned an instrument?|Is live music important to you?
Reading|Do you enjoy reading?|What did you read as a child?|Do you prefer paper books or screens?|Do you ever read in English?
Films|How often do you watch films?|Do you prefer the cinema or watching at home?|What kind of films did you like as a teenager?|Do you ever watch a film twice?
Sport|Do you do any sport?|Which sports are popular in your country?|Did you enjoy sport at school?|Is there a sport you would like to try?
Sleep|How many hours do you usually sleep?|Do you ever take naps?|What do you do when you can't sleep?|Do you prefer getting up early or late?
Mornings|What do you usually do in the morning?|Is breakfast important to you?|Has your morning routine changed recently?|Are you more productive in the morning or at night?
Weekends|What do you usually do at weekends?|What did you do last weekend?|Do you prefer busy or quiet weekends?|Do you ever work at weekends?
Friends|How often do you see your friends?|Do you prefer one close friend or a big group?|How did you meet your best friend?|What do you usually do together?
Family|Do you spend much time with your family?|Who are you most similar to in your family?|What do you enjoy doing together?|Do you live near your relatives?
Neighbours|Do you know your neighbours well?|What makes someone a good neighbour?|Have you ever had a problem with a neighbour?|Do people in your area help each other?
Shopping|Do you enjoy shopping?|Do you prefer online shopping or shops?|What was the last thing you bought?|Do you ever buy things you don't need?
Clothes|What kind of clothes do you like wearing?|Do you dress differently at work and at home?|Is fashion important to you?|Have you ever bought second-hand clothes?
Transport|How do you usually get to work or school?|Is public transport good in your area?|Do you like travelling by train?|Would you ever live without a car or a motorbike?
Travel|Do you like travelling?|What was your last trip?|Do you plan trips carefully?|Which country would you like to visit?
Holidays|What do you usually do on public holidays?|Do you prefer the beach or the mountains?|Do you like staying at home during holidays?|What is your favourite holiday memory?
Phones|What do you use your phone for most?|When did you get your first phone?|Do you ever switch it off?|Do you prefer calling or texting?
Social media|Which social media do you use?|How much time do you spend on it?|Has the way you use it changed?|Do you think you will use it less in the future?
Computers|How often do you use a computer?|Who taught you to use one?|What would be difficult without computers?|Do you like computer games?
Photos|Do you like taking photos?|Do you prefer photos of people or places?|How do you keep your photos?|Do you like being in photos?
Animals|Do you have a pet?|What animals are common where you live?|Were you afraid of any animals as a child?|Would you like to work with animals?
Plants|Do you have any plants at home?|Did you learn about plants at school?|Do people in your country often give flowers?|Would you like a garden?
Parks|Is there a park near your home?|How often do you go there?|What do people do in parks in your city?|Did you play in parks as a child?
Noise|Is your neighbourhood noisy?|What sounds do you like?|Can you work with noise around you?|Has your city become noisier?
Colours|What is your favourite colour?|Are there colours you never wear?|What colour are the walls in your room?|Do colours affect how you feel?
Gifts|Do you enjoy giving gifts?|What was the last gift you received?|How do you choose a gift?|Do you prefer money or a present?
Birthdays|How do you usually celebrate your birthday?|How did you celebrate as a child?|Are birthdays important in your culture?|Do you remember other people's birthdays?
Time|Are you usually on time?|How do you feel when others are late?|Do you wear a watch?|What do you wish you had more time for?
Memory|Do you have a good memory?|What do you often forget?|Did you have to memorise things at school?|How do you remember important dates?
Handwriting|Do you often write by hand?|Is your handwriting easy to read?|Did you learn handwriting at school?|Do you think it will disappear?
Languages|Which languages do you speak?|What do you find hard about English?|Do you ever dream in another language?|Which language would you like to learn?
News|How do you follow the news?|What kind of news interests you?|Do you talk about the news with friends?|Do you trust the news you read?
Art|Do you like art?|Did you enjoy drawing at school?|Have you visited a gallery recently?|Is there any art in your home?
Museums|Do you ever visit museums?|Did you go to museums with your school?|What kind of museum would you like to see?|Should museums be free?
Relaxing|How do you relax after a long day?|Do you find it easy to relax?|Where do you go to relax?|Did you relax differently as a child?
Water and rivers|Do you like being near water?|Can you swim?|Do you drink enough water?|Is there a river or lake near your home?
Dreams and plans|What did you want to be as a child?|Do you like making plans?|What is your plan for next year?|Do your plans often change?
Helping others|Do you like helping people?|Did your parents teach you to help others?|When did someone last help you?|Have you ever done volunteer work?`);
const P2=L(`
a person who taught you something useful|who this person is|what they taught you|how they taught you|and explain why it was useful
an older person you admire|who this person is|how you know them|what they are like|and explain why you admire them
a friend you have known for a long time|who this friend is|how you met|what you do together|and explain why you are still friends
a neighbour you remember well|who this person was|what they did|how often you saw them|and explain why you remember them
someone who has an interesting job|who this person is|what their job is|how they got it|and explain why you find it interesting
a child who made you laugh|who the child was|where you were|what the child did|and explain why it was so funny
a person who is good at solving problems|who this person is|what problem they solved|how they did it|and explain what you learned from them
a quiet place you like to go to|where it is|how often you go there|what you do there|and explain why you like it
a building that impressed you|where it is|what it looks like|what it is used for|and explain why it impressed you
a city you would like to live in for a short time|where it is|how you know about it|what you would do there|and explain why only for a short time
a market or shop you enjoy visiting|where it is|what it sells|how often you go|and explain why you enjoy it
a place near water that you have visited|where it was|who you went with|what you did there|and explain how you felt there
a place that has changed a lot|where it is|what it was like before|how it has changed|and explain how you feel about the change
a room you spent a lot of time in as a child|where it was|what was in it|what you did there|and explain why it was important to you
a journey that did not go as planned|where you were going|what went wrong|what you did|and explain how you felt afterwards
a time when you were very busy|when it was|why you were busy|how you managed|and explain what you learned from it
a time you helped a stranger|where you were|who the person was|what you did|and explain how you felt about it
a time you had to wait for a long time|where you were|what you were waiting for|what you did while waiting|and explain how you felt
an occasion when you received good news|what the news was|how you received it|who you told|and explain why it was good news
a decision you are glad you made|what the decision was|when you made it|who helped you|and explain why you are glad
a mistake you learned from|what the mistake was|when it happened|what the result was|and explain what you learned
a time you tried something for the first time|what it was|when you did it|who was with you|and explain whether you would do it again
a time you spoke in front of a group|what you spoke about|who was listening|how you prepared|and explain how it went
a celebration you enjoyed|what it was for|who was there|what happened|and explain why you enjoyed it
a rainy day you remember|when it was|where you were|what you did|and explain why you remember it
a time you changed your mind|what it was about|what you thought at first|why you changed|and explain how you feel about it now
a meal you will not forget|where you had it|who you were with|what you ate|and explain why it was special
an object you have kept for many years|what it is|where you got it|where you keep it|and explain why you have kept it
something you made yourself|what it was|how you made it|how long it took|and explain how you felt when it was finished
a gift you enjoyed giving|what it was|who you gave it to|why you chose it|and explain why you enjoyed giving it
a piece of technology you could not work without|what it is|how you use it|how long you have had it|and explain why you need it
something you own that you would like to replace|what it is|how long you have had it|what is wrong with it|and explain what you would like instead
a book or story that stayed with you|what it was about|when you read or heard it|who told you about it|and explain why it stayed with you
a film that made you think|what it was about|when you saw it|who you saw it with|and explain what it made you think about
a song or piece of music you like|what it is|when you first heard it|when you listen to it|and explain why you like it
an app or website that has helped you|what it is|how you found it|how you use it|and explain how it has helped you
a skill you would like to learn|what it is|why you do not have it yet|how you would learn it|and explain how it would change your life
a habit you would like to change|what it is|when it started|what you have tried|and explain why you want to change it
a goal you hope to reach in the next few years|what it is|how you will reach it|what might be difficult|and explain why it matters to you
a law or rule that you think is good|what it is|how you learned about it|who it affects|and explain why you think it is good
a plant, garden or natural area you like|what or where it is|what it looks like|when you see it|and explain why you like it
an outdoor activity you enjoy|what it is|where you do it|who you do it with|and explain why you enjoy it
a tradition in your family|what it is|when it takes place|who takes part|and explain why it matters to your family
an advertisement you remember|what it was for|where you saw it|what happened in it|and explain why you remember it`);
const P3=[
['Learning & teachers','What makes a good teacher?|Should schools focus more on practical skills?|How might classrooms look in fifty years?|Is it better to learn from people or from the internet?|Why do some adults stop learning?|Do exams measure ability fairly?'],
['Work & success','Why do some people change jobs so often?|Should everyone be paid according to their effort?|How has technology changed the workplace?|Is it possible to be successful without being rich?|Will people work fewer hours in the future?|What qualities does a good leader need?'],
['Cities & places','Why do so many people move to cities?|How can cities be made more pleasant to live in?|Is it important to protect old buildings?|Compare life in a village with life in a city.|Who should pay for public parks?|Might some people return to the countryside in the future?'],
['Family & age','How have families changed in the last few decades?|What can young people learn from older people?|Who should look after the elderly, families or the state?|Is it harder to raise children today than in the past?|Do grandparents play a different role now?|Should people work after the age of seventy?'],
['Technology','Do phones bring people together or keep them apart?|Should children learn to program?|Which jobs will machines never do well?|How has technology changed the way we remember things?|Is it possible to live without the internet today?|Who is responsible when technology causes harm?'],
['Environment','Whose job is it to protect the environment?|Why do some people ignore environmental problems?|Should companies pay for the waste they produce?|Can individuals really make a difference?|How might our diet change to protect the planet?|Is it fair to limit how often people fly?'],
['Media & advertising','How do advertisements influence people?|Should advertising to children be banned?|Can we trust the news today?|Why are people interested in the lives of famous people?|How will people get their news in the future?|Does the media make people more afraid?'],
['Culture & tradition','Why do some traditions disappear?|Is it important to celebrate national festivals?|Does tourism help or harm local culture?|Should museums charge visitors?|How does globalisation affect food?|Can a new tradition be created?'],
['Health & lifestyle','Why do people find it hard to change habits?|Should governments tax unhealthy food?|Are people healthier now than fifty years ago?|How does stress affect modern life?|Should sport be compulsory at school?|What role should employers play in health?'],
['Society & helping','Why do some people help strangers and others do not?|Should young people do community service?|Is modern society too competitive?|What can be done about loneliness?|Do rich countries help poor countries enough?|Does helping others make people happier?'],
['Rules & law','Why do people break rules?|Should schools have strict rules?|Is prison an effective punishment?|Do we need more laws or fewer?|How can governments make roads safer?|Should the voting age be lowered?'],
['Money & shopping','Why do people buy things they do not need?|Should children receive pocket money?|Will cash disappear?|Is it better to spend money on things or experiences?|How does online shopping affect towns?|Should schools teach people to manage money?']].map(a=>[a[0],a[1].split('|')]);
D.spk={P1,P2,P3,samples:[
{q:'Do you like the area where you live?',part:'Part 1',a:[
['6','Yes, I like it. It is quite quiet and near from my office. There are many food stalls also. But sometimes the traffic is bad, so I feel tired.','Menjawab langsung dan ada alasan. Kesalahan [[near from]] (→ [[near]]). Kosakata umum: [[quite quiet]], [[bad]].'],
['7',"Yes, I do. It's a fairly quiet neighbourhood, and it's within walking distance of my office, which saves me a lot of time. The only drawback is the traffic at rush hour.","Kolokasi tepat: [[within walking distance]], [[the only drawback]], [[rush hour]]. Relative clause [[which saves me]] benar."],
['8',"I do, actually. It's one of those neighbourhoods where the noodle seller knows your order before you open your mouth. Mind you, the rush-hour traffic drives me up the wall, but I wouldn't swap it for anywhere else.","Natural dan khas. Idiom [[drives me up the wall]] pas konteks. [[Mind you]] mengalihkan ide dengan luwes."],["9","I do, though it took me a while to come round to it. When I first moved in, all I noticed was the noise. Now I'd probably struggle to sleep without it. It's the kind of place where people still sit outside in the evening, and you end up having conversations you never planned to have.","Tidak ada kata yang mencolok, tetapi semuanya tepat: [[come round to it]], [[I'd probably struggle to]]. Presisi dan kewajaran, bukan kerumitan, yang membedakan dari Band 8."]]},
{q:'Describe a time you helped a stranger.',part:'Part 2 (potongan awal)',a:[
['6','I want to tell about a time I help a stranger. It was last year in a train station. An old woman lost her ticket and she was confuse. I help her to find the officer and then she can go home. I felt happy because she said thank you.','Cerita lengkap dan bisa dipahami. Tense tidak konsisten ([[I help]] → [[I helped]]); [[confuse]] → [[confused]]; [[tell about]] → [[talk about]].'],
['7',"I'd like to talk about something that happened last year at a train station. I noticed an elderly woman who looked really confused, and it turned out that she'd lost her ticket. I took her to the information desk and explained the situation for her, because she was too upset to speak.","Tense lampau konsisten, past perfect benar ([[she'd lost]]). Urutan peristiwa jelas."],
['8',"This was about a year ago. I was rushing for the last train home when I spotted an elderly woman going through her handbag for what must have been the tenth time. She'd lost her ticket, and she was close to tears. I remember hesitating for a second, because I knew that if I stopped, I'd miss my train. Well, I stopped.","Detail hidup, spekulasi [[must have been]], kalimat pendek untuk efek. Pendengar ingin tahu lanjutannya."],["9","The one that's stayed with me happened about a year ago, and it only lasted ten minutes. I was running for the last train when I passed an elderly woman emptying her handbag onto a bench, one thing at a time, as if the ticket might be hiding. I'd got as far as the platform before my conscience caught up with me, so I turned round.","Lancar, runtut, dan jenaka tanpa usaha. [[I'd got as far as … before]] dan [[my conscience caught up with me]] sangat alami."]]},
{q:'Do phones bring people together or keep them apart?',part:'Part 3',a:[
['6','I think both. Phone can make us talk with family who live far. But when people eat together, they always see their phone and don’t talk. So it is good and bad, it depends on the person.','Dua sisi ada, tetapi pendek. Article hilang ([[Phone]] → [[Phones]]), [[see their phone]] → [[look at their phones]].'],
['7','I suppose it depends on how we use them. They’re great for staying in touch with relatives who live far away. On the other hand, you often see families in restaurants where everybody is staring at a screen, so in that sense phones can create distance.','Struktur jelas, contoh konkret, [[in that sense]] mengikat ide.'],
['8','A bit of both, I’d say, though perhaps not in equal measure. If someone lives abroad, a phone can be a lifeline. What worries me more is the effect on people in the same room. We seem to have reached a point where giving someone your full attention feels almost old-fashioned, and I’m not convinced we’ve noticed what we’re losing.','Posisi bernuansa, cleft [[What worries me more is …]], hedging [[seem to have]], [[I’m not convinced]].'],['9','I’d question the idea that it has to be one or the other. The same phone that lets my aunt watch her grandchildren grow up will happily ruin a family dinner. If anything, it exaggerates whatever was there already: people who want to be close find a way to be, and people who’d rather not now have the perfect excuse.','Menggugat premis pertanyaan, memberi contoh, lalu menyimpulkan satu gagasan utuh. [[If anything]] dan [[who’d rather not]] presisi.']]}],
rubric:[['Fluency & Coherence',['Band 6: mau bicara panjang, tetapi sering berhenti atau mengulang','Band 7: bicara panjang tanpa usaha berarti, penghubung bervariasi','Band 8: lancar, jeda hanya untuk memikirkan isi','Band 9: lancar penuh, topik dikembangkan utuh dan runtut']],['Lexical Resource',['Band 6: cukup untuk topik umum, kadang tidak tepat','Band 7: luwes, ada kolokasi dan idiom, parafrase berhasil','Band 8: luas dan presisi, kesalahan kecil saja','Band 9: selalu tepat dan luwes di segala konteks, idiomatis']],['Grammatical Range & Accuracy',['Band 6: campuran kalimat sederhana dan kompleks, kesalahan masih sering','Band 7: beragam, banyak kalimat tanpa kesalahan','Band 8: beragam, mayoritas kalimat bebas kesalahan','Band 9: selalu akurat, selain selip khas penutur asli']],['Pronunciation',['Band 6: umumnya jelas, beberapa kata sulit ditangkap','Band 7: jelas, tekanan dan intonasi sering membantu makna','Band 8: mudah dipahami terus, aksen hampir tidak mengganggu','Band 9: dipahami tanpa usaha, intonasi menyampaikan nuansa']]],
lessons:[
{id:'umum',t:'Tiga bagian & penilaian',src:['fS','bdS','score'],ex:`<p>11–14 menit dengan penguji. Direkam. Empat kriteria dengan bobot sama.</p><div class="scrollx"><table><tr><th>Bagian</th><th>Durasi</th><th>Isi</th></tr><tr><td>1</td><td>4–5 menit</td><td>Pertanyaan tentang diri dan topik akrab</td></tr><tr><td>2</td><td>3–4 menit</td><td>Kartu topik: 1 menit persiapan, bicara 1–2 menit</td></tr><tr><td>3</td><td>4–5 menit</td><td>Diskusi abstrak terkait topik Part 2</td></tr></table></div><p><b>Yang dinilai:</b> Fluency & Coherence, Lexical Resource, Grammatical Range & Accuracy, Pronunciation. **Pendapat Anda tidak dinilai benar atau salah.**</p>`,
st:['Rekam jawaban Part 1 selama 2 menit sekarang juga.','Dengarkan sekali untuk kelancaran, sekali untuk grammar.','Pilih satu hal untuk diperbaiki, lalu rekam ulang.'],
sa:{en:"I haven't really thought about that before, but I suppose it depends on the situation.",q:'Kenapa kalimat ini berguna?',a:'Memberi waktu berpikir secara wajar',why:'Terdengar alami, bukan jeda kosong.'},
mi:['Menjawab terlalu pendek di Part 1.','Berpidato di Part 1. Cukup 2–4 kalimat.','Terlalu takut salah sehingga bicara patah-patah.'],pr:[{h:'#/drill?s=speaking&t=resp',l:'Kuis respons'}]},
{id:'hafal',t:'Peringatan: jangan menghafal',src:['bdW','bdS'],ex:`<div class="card peach"><b>Jawaban hafalan mudah dikenali penguji dan merugikan nilai.</b><p>Tandanya: nada mendadak datar, kosakata jauh di atas level Anda yang lain, atau jawaban tidak nyambung dengan pertanyaan. Deskriptor resmi Writing pun menyebut frasa hafalan sebagai penggunaan bahasa yang tidak tepat.</p></div><p>Yang boleh dilatih adalah **struktur** (jawab → alasan → contoh) dan **kolokasi**, bukan paragraf jadi.</p>`,
st:['Latih satu pertanyaan tiga kali dengan contoh yang berbeda.','Catat kata kunci saja, bukan kalimat.','Minta teman mengubah pertanyaan di tengah jalan.'],
sa:`<p><b>Hafalan:</b> [[In this contemporary era of globalisation, it is undeniable that …]]</p><p><b>Wajar:</b> [[Hmm, I'd say yes, mainly because …]]</p>`,
mi:['Memaksakan idiom di setiap jawaban.','Memakai cerita yang sama untuk kartu apa pun walau tidak cocok.'],pr:[{h:'#/speak?p=1',l:'Latihan dengan topik acak'}]},
{id:'p1',t:'Part 1: jawab + alasan + contoh',src:['fS'],ex:`<p>Rumus: **jawab langsung → alasan → contoh atau detail**. 2–4 kalimat.</p><p>Aplikasi ini punya ${P1.length} topik.</p>`,
st:['Dengar kata tanya dan tense: [[did]] → past, [[would]] → pengandaian.','Jawab di kalimat pertama.','Tambahkan [[because / since / mainly for]].','Tutup dengan contoh: [[Last week, for example, …]]'],
sa:{en:"Not as often as I'd like. I get home quite late, so I tend to order something quick. At weekends, though, I make my grandmother's fish curry.",q:'[[Do you cook often?]] Mana jawab, alasan, contoh?',a:'Kalimat 1, 2, 3',why:'Tense konsisten, ada kontras [[though]].'},
mi:['[[Yes, I do.]] lalu diam.','Mengulang pertanyaan kata demi kata.'],pr:[{h:'#/speak?p=1',l:'Mulai Part 1'}]},
{id:'p2',t:'Part 2: kartu topik 2 menit',src:['fS'],ex:`<p>1 menit persiapan (ada kertas dan pensil), lalu bicara 1–2 menit. Ada ${P2.length} kartu di sini.</p><p>**Struktur cerita:** latar (kapan, di mana) → kejadian → titik penting → perasaan dan alasan.</p>`,
st:['0–10 detik: pilih pengalaman yang **mudah diceritakan**, boleh dimodifikasi.','10–50 detik: tulis 1–2 kata kunci untuk tiap poin, bukan kalimat.','50–60 detik: siapkan kalimat pembuka.','Saat bicara: poin terakhir ([[explain why]]) diberi waktu terbanyak.','Kehabisan ide? Tambahkan perbandingan dulu/sekarang, pancaindra, atau “kalau diulang, saya akan …”.'],
sa:`<div class="cue"><b class="en" lang="en">Describe a quiet place you like to go to.</b></div><p><b>Catatan 1 menit:</b> rooftop, kos lama · tiap Minggu sore · teh, buku · lihat burung · kenapa: kerja bising, satu-satunya jam tanpa HP.</p><p><b>Pembuka:</b> [[The place that comes to mind is the rooftop of the boarding house where I used to live.]]</p>`,
mi:['Menulis kalimat lengkap saat persiapan.','Berhenti di 45 detik.','Hanya membaca poin di kartu.'],pr:[{h:'#/speak?p=2',l:'Mulai Part 2'}]},
{id:'p3',t:'Part 3: berargumen',src:['fS'],ex:`<p>Pertanyaan umum tentang masyarakat, bukan diri Anda. Jawab 4–6 kalimat.</p><ul><li>**Berpendapat:** [[I'd argue that …]], [[It seems to me that …]]</li><li>**Spekulasi:** [[It might well …]], [[I can imagine … becoming …]]</li><li>**Membandingkan:** [[whereas]], [[far more … than]], [[compared with my parents' generation]]</li><li>**Konsesi:** [[That said, …]], [[Having said that, …]]</li></ul>`,
st:['Beri posisi singkat.','Jelaskan alasannya.','Beri contoh dari masyarakat, bukan hanya diri sendiri.','Tambahkan sisi lain atau akibat ke depan.'],
sa:{en:"I'd argue that they will shrink rather than disappear. Older customers in particular still like to handle money. That said, in big cities I can easily imagine cash becoming a rarity within a decade.",q:'[[Will cash disappear?]] Teknik apa saja yang dipakai?',a:'Pendapat, alasan, konsesi, spekulasi',why:'[[I’d argue]], [[in particular]], [[That said]], [[I can easily imagine]].'},
mi:['Hanya menceritakan diri sendiri.','Menjawab [[It depends]] tanpa menjelaskan tergantung apa.'],pr:[{h:'#/speak?p=3',l:'Mulai Part 3'}]},
{id:'contoh',t:'Contoh Band 6 / 7 / 8 / 9',w:'spk',src:['bdS'],ex:`<p>Pertanyaan yang sama, empat tingkat jawaban. Ketuk ikon suara untuk mendengar. Bandnya perkiraan saya, dan suara TTS tidak menggambarkan kriteria Pronunciation.</p>`,
st:['Dengar tanpa membaca. Tebak bandnya.','Baca anotasinya.','Buat versi Anda sendiri, lalu rekam.'],sa:'',mi:['Meniru jawaban Band 8 atau 9 kata demi kata.'],pr:[{h:'#/speak?p=1',l:'Rekam jawaban Anda'}]},
{id:'lafal',t:'Pelafalan',w:'pron',ex:`<p>Tujuannya **mudah dipahami**, bukan beraksen British. Tiga hal yang paling berpengaruh: tekanan kata, intonasi, dan bunyi akhir.</p>`,
st:['Tandai suku kata bertekanan setiap mencatat kata baru: de-**VE**-lop.','Tekan kata isi, lemahkan kata tugas: [[I WENT to the MARket]].','Naikkan nada untuk daftar, turunkan di akhir pernyataan.','Tirukan satu kalimat lima kali, rekam yang kelima.'],
sa:{en:'She thinks three things are worth sharing.',q:'Bunyi sulit di kalimat ini?',a:'th, -s/-ks, sh',why:'Penutur Indonesia sering mengucapkan [[thinks]] sebagai “ting”.'},
mi:['Menghilangkan bunyi akhir: [[world]] → “wol”, [[asked]] → “as”.','Menekan semua suku kata sama kuat.'],pr:[{h:'#/drill?s=speaking&t=stress',l:'Kuis word stress'}]}
],
pron:[['/θ/ vs /t/','think|tink ✗, three|tree','Ujung lidah di antara gigi, embuskan udara.',['think','three','thank','tree']],['/ð/ vs /d/','they|day','Seperti /θ/, tetapi pita suara bergetar.',['they','day','then','den']],['/v/ vs /f/','very|ferry','Gigi atas menyentuh bibir bawah, bergetar.',['very','ferry','van','fan']],['/ʃ/ vs /s/','she|see','Bibir maju, lidah mundur.',['she','see','ship','sip']],['/ɪ/ vs /iː/','ship|sheep','/ɪ/ pendek dan santai; /iː/ panjang, bibir tersenyum.',['ship','sheep','live','leave']],['/æ/ vs /e/','bad|bed','/æ/ mulut lebih lebar.',['bad','bed','man','men']],['/z/ akhir','eyes|ice','Jangan ubah /z/ jadi /s/.',['eyes','ice','prize','price']],['Gugus akhir','asked, texts, months','Ucapkan semua konsonan, pelan dulu.',['asked','texts','months','world']]],
stress:['PHOtograph|photograph','phoTOgraphy|photography','photoGRAPHic|photographic','eCOnomy|economy','ecoNOmic|economic','deVElop|develop','enVIronment|environment','comMUnicate|communicate','eduCAtion|education','GOvernment|government','techNOlogy|technology','COMfortable|comfortable','VEGetable|vegetable','opporTUnity|opportunity','sigNIficant|significant','reCORD (verb)|record']
};
})();
