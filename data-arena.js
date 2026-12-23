D.arena={
/* {salah>benar} */
errors:`
The number of tourists {have>has} increased since 2010.|Subjeknya [[The number]], tunggal.
She gave me some useful {advices>advice}.|[[advice]] tak terhitung.
There are {less>fewer} cars on the road today.|[[cars]] terhitung → fewer.
I am {agree>in agreement} with this opinion.|[[agree]] adalah verb: [[I agree]] atau [[I am in agreement]].
Many people {is>are} worried about their jobs.|[[people]] jamak.
He has lived here {since>for} five years.|[[for]] + lamanya; [[since]] + titik waktu.
The graph shows how prices {was>were} affected.|[[prices]] jamak.
We discussed {about>–} the problem yesterday.|[[discuss]] tanpa preposisi.
If I {would>–} had more time, I would travel.|Tidak ada [[would]] di klausa if tipe 2: [[If I had …]]
She is {more>–} taller than her sister.|[[taller]] sudah komparatif.
Sales rose {significant>significantly} in May.|Menerangkan verb → adverb.
There was a {sharply>sharp} fall in prices.|Menerangkan noun → adjective.
The {informations>information} on the website is wrong.|[[information]] tak terhitung.
He is one of the best {student>students} in the class.|one of the + superlatif + jamak.
I look forward to {meet>meeting} you.|[[look forward to]] + V-ing.
Despite {of>–} the rain, we went out.|[[despite]] tanpa of; [[in spite of]].
Although it was late, {but>–} we continued.|Pilih [[although]] atau [[but]], jangan keduanya.
The government should {to>–} invest in schools.|Modal + verb dasar.
Pollution has a bad {affect>effect} on health.|Noun = effect; verb = affect.
My sister is {a>an} engineer.|Bunyi vokal → an.
The {childrens>children} were playing outside.|[[children]] sudah jamak.
I have {visit>visited} three museums this year.|have + V3.
Everybody {know>knows} the answer.|[[everybody]] tunggal.
The bridge {built>was built} in 1932.|Pasif perlu [[be]].
He suggested {to go>going} by train.|suggest + V-ing.
It depends {of>on} the weather.|depend on.
The figure peaked {in>at} 60 per cent.|peak at + angka.
Prices increased {to>by} 5 dollars, from 20 to 25.|Selisih → by.
She {don't>doesn't} like cooking.|Orang ketiga tunggal.
People {which>who} live alone may feel lonely.|Orang → who.
The cost of living is {raising>rising} quickly.|[[rise]] intransitif; [[raise]] butuh objek.
I was very {boring>bored} during the lecture.|Perasaan → -ed; penyebab → -ing.
{According>In} my opinion, this is unfair.|[[In my opinion]]; [[according to]] untuk orang lain.
Nowadays, {the>–} technology is part of daily life.|Benda umum tak terhitung tanpa [[the]].
The students did {a lot of mistakes>made}.|[[make mistakes]], bukan do: [[made a lot of mistakes]].
It is {much>very} important to sleep well.|very + adjective; much + komparatif.
This is {most>the most} important reason.|Superlatif perlu [[the]].
Men and women should have the same {rights>rights}.|x
`.trim().split('\n').filter(l=>!/\|x$/.test(l)&&!/a lot of mistakes>/.test(l)).join('\n'),
order:['Not only does exercise improve health, but it also reduces stress.','What I miss most is the noise of my old street.','If I had known about the course, I would have applied.','It is widely believed that early education shapes later success.','The more you practise, the more confident you become.','Rarely do young people read newspapers from cover to cover.','Having finished the course, she found a job within a week.','The figure rose sharply before levelling off in 2015.','People who live alone tend to spend less on food.','There has been a steady decline in the use of cash.','Were taxes to rise, some firms might leave the country.','The city where I grew up has changed beyond recognition.','Twice as many women as men chose to study languages.','It was my teacher who encouraged me to write.','Although cars are convenient, they cause serious pollution.','By 2050, the population will have reached ten million.','No sooner had we arrived than it started to rain.','The report, which was published in May, caused a debate.','I would rather live in a village than in a city.','The leaves are dried before being rolled by hand.','She is one of the most generous people I have ever met.','Built in 1900, the station is still in use today.','Unless action is taken soon, the species will disappear.','I suppose it depends on how the money is spent.','The museum is far less crowded in the morning.','Only by working together can we solve this problem.','A growing number of companies allow staff to work from home.','What worries me is that nobody seems to notice.','The old theatre has been converted into flats.','I used to walk to school with my grandfather.'],
sums:[['Task 2: Posisi jelas?','x']],
pron:['I usually have rice for breakfast.','She thinks the third theatre is thirsty work.','Three thousand visitors arrived on Thursday.','The weather was better than we had expected.','Very few villages have developed vineyards.','She sells seashells in a small shop.','I asked her what the texts were about.','The world has changed enormously since then.','He finished his homework in five minutes.','Would you rather live in a big city or a small village?','It was the most comfortable hotel I have ever stayed in.','Photography is an interesting hobby.','The government should invest in vegetables, not advertisements.','I would like to talk about a journey that went wrong.','Technology has transformed the way we communicate.']
};
delete D.arena.sums;
