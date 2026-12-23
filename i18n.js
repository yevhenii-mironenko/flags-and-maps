// Переклади. Українські назви країн і штатів – у data.js та data-us.js; тут англійські й турецькі.
// Рядок: код | назва | столиця | примітка.
const NAMES = {
en: {
world: `al|Albania|Tirana
ad|Andorra|Andorra la Vella
at|Austria|Vienna
by|Belarus|Minsk
be|Belgium|Brussels
ba|Bosnia and Herzegovina|Sarajevo
bg|Bulgaria|Sofia
hr|Croatia|Zagreb
cy|Cyprus|Nicosia|Geographically the island is in Asia, politically in Europe.
cz|Czechia|Prague
dk|Denmark|Copenhagen
ee|Estonia|Tallinn
fi|Finland|Helsinki
fr|France|Paris
de|Germany|Berlin
gr|Greece|Athens
hu|Hungary|Budapest
is|Iceland|Reykjavik
ie|Ireland|Dublin
it|Italy|Rome
lv|Latvia|Riga
li|Liechtenstein|Vaduz
lt|Lithuania|Vilnius
lu|Luxembourg|Luxembourg
mt|Malta|Valletta
md|Moldova|Chisinau
mc|Monaco|Monaco|The flag differs from Indonesia's only in its proportions.
me|Montenegro|Podgorica
nl|Netherlands|Amsterdam|The government and parliament sit in The Hague.
mk|North Macedonia|Skopje
no|Norway|Oslo
pl|Poland|Warsaw
pt|Portugal|Lisbon
ro|Romania|Bucharest|The flag is almost identical to Chad's: the blue of Chad is darker.
ru|Russia|Moscow
sm|San Marino|San Marino
rs|Serbia|Belgrade
sk|Slovakia|Bratislava
si|Slovenia|Ljubljana
es|Spain|Madrid
se|Sweden|Stockholm
ch|Switzerland|Bern|Bern is the "federal city": the law does not formally name a capital.
ua|Ukraine|Kyiv
gb|United Kingdom|London
va|Vatican City|Vatican City
af|Afghanistan|Kabul|This is the tricolour of the republic, still used at the UN; the Taliban use a white flag.
am|Armenia|Yerevan
az|Azerbaijan|Baku
bh|Bahrain|Manama
bd|Bangladesh|Dhaka
bt|Bhutan|Thimphu
bn|Brunei|Bandar Seri Begawan
kh|Cambodia|Phnom Penh
cn|China|Beijing
ge|Georgia|Tbilisi
in|India|New Delhi
id|Indonesia|Jakarta|The new capital, Nusantara, is still being built.
ir|Iran|Tehran
iq|Iraq|Baghdad
il|Israel|Jerusalem|Most states do not recognise this status and keep their embassies in Tel Aviv.
jp|Japan|Tokyo
jo|Jordan|Amman
kz|Kazakhstan|Astana|The city was called Nur-Sultan from 2019 to 2022.
kw|Kuwait|Kuwait City
kg|Kyrgyzstan|Bishkek
la|Laos|Vientiane
lb|Lebanon|Beirut
my|Malaysia|Kuala Lumpur|The government works in Putrajaya.
mv|Maldives|Malé
mn|Mongolia|Ulaanbaatar
mm|Myanmar|Naypyidaw|Yangon was the capital until 2006.
np|Nepal|Kathmandu
kp|North Korea|Pyongyang
om|Oman|Muscat
pk|Pakistan|Islamabad
ps|Palestine|Ramallah|Ramallah is the administrative centre; the proclaimed capital is East Jerusalem.
ph|Philippines|Manila
qa|Qatar|Doha
sa|Saudi Arabia|Riyadh
sg|Singapore|Singapore
kr|South Korea|Seoul
lk|Sri Lanka|Sri Jayawardenepura Kotte|The largest city and former capital is Colombo.
sy|Syria|Damascus
tj|Tajikistan|Dushanbe
th|Thailand|Bangkok
tl|Timor-Leste|Dili
tr|Türkiye|Ankara
tm|Turkmenistan|Ashgabat
ae|United Arab Emirates|Abu Dhabi
uz|Uzbekistan|Tashkent
vn|Vietnam|Hanoi
ye|Yemen|Sanaa|The city is held by the Houthis; the recognised government works in Aden.
dz|Algeria|Algiers
ao|Angola|Luanda
bj|Benin|Porto-Novo|The government works in Cotonou.
bw|Botswana|Gaborone
bf|Burkina Faso|Ouagadougou
bi|Burundi|Gitega|Bujumbura was the capital until 2019.
cv|Cape Verde|Praia
cm|Cameroon|Yaoundé
cf|Central African Republic|Bangui
td|Chad|N'Djamena|The flag is almost identical to Romania's: the blue of Chad is darker.
km|Comoros|Moroni
cg|Republic of the Congo|Brazzaville
cd|Democratic Republic of the Congo|Kinshasa
ci|Côte d'Ivoire|Yamoussoukro|The largest city and de facto seat of government is Abidjan.
dj|Djibouti|Djibouti
eg|Egypt|Cairo
gq|Equatorial Guinea|Ciudad de la Paz|The capital since January 2026; it was Malabo before, and many sources still say so.
er|Eritrea|Asmara
sz|Eswatini|Mbabane|The royal and parliamentary capital is Lobamba.
et|Ethiopia|Addis Ababa
ga|Gabon|Libreville
gm|Gambia|Banjul
gh|Ghana|Accra
gn|Guinea|Conakry
gw|Guinea-Bissau|Bissau
ke|Kenya|Nairobi
ls|Lesotho|Maseru
lr|Liberia|Monrovia
ly|Libya|Tripoli
mg|Madagascar|Antananarivo
mw|Malawi|Lilongwe
ml|Mali|Bamako
mr|Mauritania|Nouakchott
mu|Mauritius|Port Louis
ma|Morocco|Rabat
mz|Mozambique|Maputo
na|Namibia|Windhoek
ne|Niger|Niamey
ng|Nigeria|Abuja|Lagos was the capital until 1991.
rw|Rwanda|Kigali
st|São Tomé and Príncipe|São Tomé
sn|Senegal|Dakar
sc|Seychelles|Victoria
sl|Sierra Leone|Freetown
so|Somalia|Mogadishu
za|South Africa|Pretoria|There are three capitals: Pretoria (government), Cape Town (parliament), Bloemfontein (courts).
ss|South Sudan|Juba
sd|Sudan|Khartoum
tz|Tanzania|Dodoma|The largest city and former capital is Dar es Salaam.
tg|Togo|Lomé
tn|Tunisia|Tunis
ug|Uganda|Kampala
zm|Zambia|Lusaka
zw|Zimbabwe|Harare
ag|Antigua and Barbuda|St. John's
ar|Argentina|Buenos Aires
bs|Bahamas|Nassau
bb|Barbados|Bridgetown
bz|Belize|Belmopan
bo|Bolivia|Sucre|Sucre is the constitutional capital; the government works in La Paz.
br|Brazil|Brasília
ca|Canada|Ottawa
cl|Chile|Santiago
co|Colombia|Bogotá
cr|Costa Rica|San José
cu|Cuba|Havana
dm|Dominica|Roseau
do|Dominican Republic|Santo Domingo
ec|Ecuador|Quito
sv|El Salvador|San Salvador
gd|Grenada|St. George's
gt|Guatemala|Guatemala City
gy|Guyana|Georgetown
ht|Haiti|Port-au-Prince
hn|Honduras|Tegucigalpa
jm|Jamaica|Kingston
mx|Mexico|Mexico City
ni|Nicaragua|Managua
pa|Panama|Panama City
py|Paraguay|Asunción
pe|Peru|Lima
kn|Saint Kitts and Nevis|Basseterre
lc|Saint Lucia|Castries
vc|Saint Vincent and the Grenadines|Kingstown
sr|Suriname|Paramaribo
tt|Trinidad and Tobago|Port of Spain
us|United States|Washington, D.C.
uy|Uruguay|Montevideo
ve|Venezuela|Caracas
au|Australia|Canberra
fj|Fiji|Suva
ki|Kiribati|South Tarawa
mh|Marshall Islands|Majuro
fm|Micronesia|Palikir
nr|Nauru|Yaren|There is no official capital; the government works in Yaren District.
nz|New Zealand|Wellington
pw|Palau|Ngerulmud
pg|Papua New Guinea|Port Moresby
ws|Samoa|Apia
sb|Solomon Islands|Honiara
to|Tonga|Nuku'alofa
tv|Tuvalu|Funafuti
vu|Vanuatu|Port Vila`,
us: `ct|Connecticut|Hartford
me|Maine|Augusta
ma|Massachusetts|Boston
nh|New Hampshire|Concord
nj|New Jersey|Trenton
ny|New York|Albany|New York City is the largest city in the state, but not its capital.
pa|Pennsylvania|Harrisburg|The largest city is Philadelphia.
ri|Rhode Island|Providence|The smallest state by area.
vt|Vermont|Montpelier|The least populous state capital.
il|Illinois|Springfield|The largest city is Chicago.
in|Indiana|Indianapolis
ia|Iowa|Des Moines
ks|Kansas|Topeka
mi|Michigan|Lansing|The largest city is Detroit.
mn|Minnesota|Saint Paul|The current flag dates from 2024. The largest city is Minneapolis.
mo|Missouri|Jefferson City
ne|Nebraska|Lincoln
nd|North Dakota|Bismarck
oh|Ohio|Columbus|The only state flag that is not a rectangle.
sd|South Dakota|Pierre
wi|Wisconsin|Madison|The largest city is Milwaukee.
al|Alabama|Montgomery
ar|Arkansas|Little Rock
de|Delaware|Dover|The first state to ratify the US Constitution: the date, 7 December 1787, is on the flag.
fl|Florida|Tallahassee|The best-known city is Miami.
ga|Georgia|Atlanta
ky|Kentucky|Frankfort|The largest city is Louisville.
la|Louisiana|Baton Rouge|The best-known city is New Orleans.
md|Maryland|Annapolis|The largest city is Baltimore.
ms|Mississippi|Jackson|The current flag dates from 2021.
nc|North Carolina|Raleigh|The largest city is Charlotte.
ok|Oklahoma|Oklahoma City
sc|South Carolina|Columbia
tn|Tennessee|Nashville
tx|Texas|Austin|The largest city is Houston.
va|Virginia|Richmond
wv|West Virginia|Charleston
ak|Alaska|Juneau|The largest state by area. On the map it is an inset at a different scale.
az|Arizona|Phoenix
ca|California|Sacramento|The largest city is Los Angeles.
co|Colorado|Denver
hi|Hawaii|Honolulu|On the map the islands are an inset.
id|Idaho|Boise
mt|Montana|Helena
nv|Nevada|Carson City|The largest city is Las Vegas.
nm|New Mexico|Santa Fe|The largest city is Albuquerque.
or|Oregon|Salem|The largest city is Portland.
ut|Utah|Salt Lake City|The current flag dates from 2024.
wa|Washington|Olympia|Not to be confused with the US capital. The largest city is Seattle.
wy|Wyoming|Cheyenne`
},
tr: {
world: `al|Arnavutluk|Tiran
ad|Andorra|Andorra la Vella
at|Avusturya|Viyana
by|Belarus|Minsk
be|Belçika|Brüksel
ba|Bosna-Hersek|Saraybosna
bg|Bulgaristan|Sofya
hr|Hırvatistan|Zagreb
cy|Kıbrıs|Lefkoşa|Ada coğrafi olarak Asya'da, siyasi olarak Avrupa'dadır.
cz|Çekya|Prag
dk|Danimarka|Kopenhag
ee|Estonya|Tallinn
fi|Finlandiya|Helsinki
fr|Fransa|Paris
de|Almanya|Berlin
gr|Yunanistan|Atina
hu|Macaristan|Budapeşte
is|İzlanda|Reykjavik
ie|İrlanda|Dublin
it|İtalya|Roma
lv|Letonya|Riga
li|Liechtenstein|Vaduz
lt|Litvanya|Vilnius
lu|Lüksemburg|Lüksemburg
mt|Malta|Valletta
md|Moldova|Kişinev
mc|Monako|Monako|Bayrağı Endonezya bayrağından yalnızca oranlarıyla ayrılır.
me|Karadağ|Podgorica
nl|Hollanda|Amsterdam|Hükûmet ve parlamento Lahey'dedir.
mk|Kuzey Makedonya|Üsküp
no|Norveç|Oslo
pl|Polonya|Varşova
pt|Portekiz|Lizbon
ro|Romanya|Bükreş|Bayrağı Çad bayrağıyla neredeyse aynıdır: Çad'ın mavisi daha koyudur.
ru|Rusya|Moskova
sm|San Marino|San Marino
rs|Sırbistan|Belgrad
sk|Slovakya|Bratislava
si|Slovenya|Ljubljana
es|İspanya|Madrid
se|İsveç|Stockholm
ch|İsviçre|Bern|Bern "federal şehir"dir: yasa resmî bir başkent belirlemez.
ua|Ukrayna|Kyiv|Türkçe kaynaklarda Kiev biçimi de yaygındır.
gb|Birleşik Krallık|Londra
va|Vatikan|Vatikan
af|Afganistan|Kabil|Gösterilen, BM'de hâlâ kullanılan cumhuriyet bayrağıdır; Taliban beyaz bayrak kullanır.
am|Ermenistan|Erivan
az|Azerbaycan|Bakü
bh|Bahreyn|Manama
bd|Bangladeş|Dakka
bt|Butan|Thimphu
bn|Brunei|Bandar Seri Begawan
kh|Kamboçya|Phnom Penh
cn|Çin|Pekin
ge|Gürcistan|Tiflis
in|Hindistan|Yeni Delhi
id|Endonezya|Cakarta|Yeni başkent Nusantara hâlâ inşa ediliyor.
ir|İran|Tahran
iq|Irak|Bağdat
il|İsrail|Kudüs|Devletlerin çoğu bu statüyü tanımaz ve büyükelçiliklerini Tel Aviv'de tutar.
jp|Japonya|Tokyo
jo|Ürdün|Amman
kz|Kazakistan|Astana|Şehrin adı 2019–2022 arasında Nur-Sultan'dı.
kw|Kuveyt|Kuveyt
kg|Kırgızistan|Bişkek
la|Laos|Vientiane
lb|Lübnan|Beyrut
my|Malezya|Kuala Lumpur|Hükûmet Putrajaya'da çalışır.
mv|Maldivler|Male
mn|Moğolistan|Ulan Batur
mm|Myanmar|Nepido|2006'ya kadar başkent Yangon'du.
np|Nepal|Katmandu
kp|Kuzey Kore|Pyongyang
om|Umman|Maskat
pk|Pakistan|İslamabad
ps|Filistin|Ramallah|Ramallah idari merkezdir; ilan edilen başkent Doğu Kudüs'tür.
ph|Filipinler|Manila
qa|Katar|Doha
sa|Suudi Arabistan|Riyad
sg|Singapur|Singapur
kr|Güney Kore|Seul
lk|Sri Lanka|Sri Jayawardenepura Kotte|En büyük şehir ve eski başkent Kolombo'dur.
sy|Suriye|Şam
tj|Tacikistan|Duşanbe
th|Tayland|Bangkok
tl|Doğu Timor|Dili
tr|Türkiye|Ankara
tm|Türkmenistan|Aşkabat
ae|Birleşik Arap Emirlikleri|Abu Dabi
uz|Özbekistan|Taşkent
vn|Vietnam|Hanoi
ye|Yemen|Sana|Şehir Husilerin denetimindedir; tanınan hükûmet Aden'de çalışır.
dz|Cezayir|Cezayir
ao|Angola|Luanda
bj|Benin|Porto-Novo|Hükûmet Cotonou'da çalışır.
bw|Botsvana|Gaborone
bf|Burkina Faso|Ouagadougou
bi|Burundi|Gitega|2019'a kadar başkent Bujumbura'ydı.
cv|Cabo Verde|Praia
cm|Kamerun|Yaounde
cf|Orta Afrika Cumhuriyeti|Bangui
td|Çad|N'Djamena|Bayrağı Romanya bayrağıyla neredeyse aynıdır: Çad'ın mavisi daha koyudur.
km|Komorlar|Moroni
cg|Kongo Cumhuriyeti|Brazzaville
cd|Demokratik Kongo Cumhuriyeti|Kinşasa
ci|Fildişi Sahili|Yamoussoukro|En büyük şehir ve hükûmetin fiilî merkezi Abidjan'dır.
dj|Cibuti|Cibuti
eg|Mısır|Kahire
gq|Ekvator Ginesi|Ciudad de la Paz|Ocak 2026'dan beri başkent; önceden Malabo'ydu ve birçok kaynak hâlâ onu gösterir.
er|Eritre|Asmara
sz|Esvatini|Mbabane|Kraliyetin ve parlamentonun merkezi Lobamba'dır.
et|Etiyopya|Addis Ababa
ga|Gabon|Libreville
gm|Gambiya|Banjul
gh|Gana|Akra
gn|Gine|Konakri
gw|Gine-Bissau|Bissau
ke|Kenya|Nairobi
ls|Lesotho|Maseru
lr|Liberya|Monrovia
ly|Libya|Trablus
mg|Madagaskar|Antananarivo
mw|Malavi|Lilongwe
ml|Mali|Bamako
mr|Moritanya|Nuakşot
mu|Mauritius|Port Louis
ma|Fas|Rabat
mz|Mozambik|Maputo
na|Namibya|Windhoek
ne|Nijer|Niamey
ng|Nijerya|Abuja|1991'e kadar başkent Lagos'tu.
rw|Ruanda|Kigali
st|Sao Tome ve Principe|Sao Tome
sn|Senegal|Dakar
sc|Seyşeller|Victoria
sl|Sierra Leone|Freetown
so|Somali|Mogadişu
za|Güney Afrika|Pretoria|Üç başkenti vardır: Pretoria (hükûmet), Cape Town (parlamento), Bloemfontein (yargı).
ss|Güney Sudan|Juba
sd|Sudan|Hartum
tz|Tanzanya|Dodoma|En büyük şehir ve eski başkent Darüsselam'dır.
tg|Togo|Lome
tn|Tunus|Tunus
ug|Uganda|Kampala
zm|Zambiya|Lusaka
zw|Zimbabve|Harare
ag|Antigua ve Barbuda|Saint John's
ar|Arjantin|Buenos Aires
bs|Bahamalar|Nassau
bb|Barbados|Bridgetown
bz|Belize|Belmopan
bo|Bolivya|Sucre|Sucre anayasal başkenttir; hükûmet La Paz'da çalışır.
br|Brezilya|Brasilia
ca|Kanada|Ottawa
cl|Şili|Santiago
co|Kolombiya|Bogota
cr|Kosta Rika|San Jose
cu|Küba|Havana
dm|Dominika|Roseau
do|Dominik Cumhuriyeti|Santo Domingo
ec|Ekvador|Quito
sv|El Salvador|San Salvador
gd|Grenada|Saint George's
gt|Guatemala|Guatemala
gy|Guyana|Georgetown
ht|Haiti|Port-au-Prince
hn|Honduras|Tegucigalpa
jm|Jamaika|Kingston
mx|Meksika|Meksiko
ni|Nikaragua|Managua
pa|Panama|Panama
py|Paraguay|Asuncion
pe|Peru|Lima
kn|Saint Kitts ve Nevis|Basseterre
lc|Saint Lucia|Castries
vc|Saint Vincent ve Grenadinler|Kingstown
sr|Surinam|Paramaribo
tt|Trinidad ve Tobago|Port of Spain
us|Amerika Birleşik Devletleri|Washington
uy|Uruguay|Montevideo
ve|Venezuela|Karakas
au|Avustralya|Canberra
fj|Fiji|Suva
ki|Kiribati|Güney Tarawa
mh|Marshall Adaları|Majuro
fm|Mikronezya|Palikir
nr|Nauru|Yaren|Resmî başkenti yoktur; hükûmet Yaren bölgesinde çalışır.
nz|Yeni Zelanda|Wellington
pw|Palau|Ngerulmud
pg|Papua Yeni Gine|Port Moresby
ws|Samoa|Apia
sb|Solomon Adaları|Honiara
to|Tonga|Nuku'alofa
tv|Tuvalu|Funafuti
vu|Vanuatu|Port Vila`,
us: `ct|Connecticut|Hartford
me|Maine|Augusta
ma|Massachusetts|Boston
nh|New Hampshire|Concord
nj|New Jersey|Trenton
ny|New York|Albany|New York şehri eyaletin en büyük şehridir ama başkenti değildir.
pa|Pensilvanya|Harrisburg|En büyük şehir Philadelphia'dır.
ri|Rhode Island|Providence|Yüzölçümü en küçük eyalet.
vt|Vermont|Montpelier|Nüfusu en az olan eyalet başkenti.
il|Illinois|Springfield|En büyük şehir Chicago'dur.
in|Indiana|Indianapolis
ia|Iowa|Des Moines
ks|Kansas|Topeka
mi|Michigan|Lansing|En büyük şehir Detroit'tir.
mn|Minnesota|Saint Paul|Bugünkü bayrak 2024'ten beri kullanılıyor. En büyük şehir Minneapolis'tir.
mo|Missouri|Jefferson City
ne|Nebraska|Lincoln
nd|Kuzey Dakota|Bismarck
oh|Ohio|Columbus|Dikdörtgen olmayan tek eyalet bayrağı.
sd|Güney Dakota|Pierre
wi|Wisconsin|Madison|En büyük şehir Milwaukee'dir.
al|Alabama|Montgomery
ar|Arkansas|Little Rock
de|Delaware|Dover|ABD Anayasası'nı onaylayan ilk eyalet: 7 Aralık 1787 tarihi bayrakta yazar.
fl|Florida|Tallahassee|En tanınmış şehir Miami'dir.
ga|Georgia|Atlanta
ky|Kentucky|Frankfort|En büyük şehir Louisville'dir.
la|Louisiana|Baton Rouge|En tanınmış şehir New Orleans'tır.
md|Maryland|Annapolis|En büyük şehir Baltimore'dur.
ms|Mississippi|Jackson|Bugünkü bayrak 2021'den beri kullanılıyor.
nc|Kuzey Karolina|Raleigh|En büyük şehir Charlotte'tır.
ok|Oklahoma|Oklahoma City
sc|Güney Karolina|Columbia
tn|Tennessee|Nashville
tx|Teksas|Austin|En büyük şehir Houston'dır.
va|Virginia|Richmond
wv|Batı Virginia|Charleston
ak|Alaska|Juneau|Yüzölçümü en büyük eyalet. Haritada farklı ölçekte ayrı gösterilir.
az|Arizona|Phoenix
ca|Kaliforniya|Sacramento|En büyük şehir Los Angeles'tır.
co|Colorado|Denver
hi|Hawaii|Honolulu|Adalar haritada ayrı gösterilir.
id|Idaho|Boise
mt|Montana|Helena
nv|Nevada|Carson City|En büyük şehir Las Vegas'tır.
nm|New Mexico|Santa Fe|En büyük şehir Albuquerque'dir.
or|Oregon|Salem|En büyük şehir Portland'dır.
ut|Utah|Salt Lake City|Bugünkü bayrak 2024'ten beri kullanılıyor.
wa|Washington|Olympia|ABD'nin başkentiyle karıştırılmamalıdır. En büyük şehir Seattle'dır.
wy|Wyoming|Cheyenne`
}};

// Тексти інтерфейсу. {0}, {1}… – місця для чисел і назв.
const UI = {
uk: {
  title:'Прапори і столиці', play:'Гра', atlas:'Атлас', world:'Країни світу', us:'Штати США',
  setup:'Налаштування', q:'Режим гри', prog:'Прогрес', grp:{flags:'Прапори',maps:'Карта',caps:'Столиці'}, region:'Регіон', answer:'Відповідь', pick:'Обрати з чотирьох', recall:'Пригадати самостійно', lang:'Мова',
  stat:'Засвоєно: {0}. У вивченні: {1}. Нових: {2}.', day:'сьогодні правильно {0} з {1}', day0:'сьогодні ще не грали',
  info:'Помилка повертається за хвилину, правильна відповідь – через дедалі довший проміжок: 10 хвилин, день, 3 дні, тиждень, 3 тижні. Прогрес зберігається на цьому пристрої, окремо для кожного браузера.',
  offOk:'Готово до роботи без інтернету.', offNo:'Офлайн-режим недоступний: сторінку треба відкрити за адресою https.',
  wipe:'Скинути прогрес', wipe2:'Натисніть ще раз, щоб стерти все',
  next:'Далі', yes:'Правильно', no:'Ні', mine:'Ви обрали', show:'Показати відповідь', forgot:'Не згадав', knew:'Згадав', reply:'Відповісти',
  loading:'Завантаження карти…', mapfail:'Карту не вдалося завантажити. Оновіть сторінку.', none:'Нічого не знайдено.',
  flag:'Прапор', opt:'Варіант {0}', map:'Карта', zin:'Наблизити', zout:'Віддалити',
  offs:'Вимикати вгадані', offsHint:'Вгадане більше не трапляється в цьому колі, а на карті стає зеленим і неактивним. Помилки повертаються.',
  zoom:'Наближати карту', zoomHint:'Перед питанням карта підлітає до потрібної частини світу. Якщо вимкнути, щоразу показує всю карту.',
  already:'Уже вгадано: {0}',
  dunno:'Не знаю', right:'Правильна відповідь',
  round:'У цьому колі вгадано {0} з {1}.', again:'Почати коло знову', end:'Коло завершено: вгадано все',
  g:{world:{all:'Увесь світ',reg:{europe:'Європа',asia:'Азія',africa:'Африка',america:'Америка',oceania:'Океанія'},
    modes:{fc:'Прапор → країна',cf:'Країна → прапор',cs:'Країна → столиця',sc:'Столиця → країна',fs:'Прапор → столиця',mc:'Місце на карті → країна',cm:'Країна → місце на карті'},
    ask:{fc:'Чий це прапор?',cf:'Який прапор у цієї країни?',cs:'Яка столиця?',sc:'Столиця якої країни?',fs:'Яка столиця цієї країни?',mc:'Яку країну виділено?',cm:'Знайдіть на карті: {0}'},
    tap:'Торкніться країни на карті',hint:'Торкніться країни, щоб побачити назву.',ph:'Країна або столиця',
    foot:'Перелік: 193 держави – члени ООН, а також Ватикан і Палестина. Прапори зведено до пропорції 4:3. Зображення: flag-icons (ліцензія MIT). Карта: Natural Earth, кордони за українською позицією; сірі території до переліку не входять.'},
  us:{all:'Усі штати',reg:{northeast:'Північний схід',midwest:'Середній Захід',south:'Південь',west:'Захід'},
    modes:{fc:'Прапор → штат',cf:'Штат → прапор',cs:'Штат → столиця',sc:'Столиця → штат',fs:'Прапор → столиця',mc:'Місце на карті → штат',cm:'Штат → місце на карті'},
    ask:{fc:'Чий це прапор?',cf:'Який прапор у цього штату?',cs:'Яка столиця?',sc:'Столиця якого штату?',fs:'Яка столиця цього штату?',mc:'Який штат виділено?',cm:'Знайдіть на карті: {0}'},
    tap:'Торкніться штату на карті',hint:'Торкніться штату, щоб побачити назву.',ph:'Штат або столиця',
    foot:'Перелік: 50 штатів. Округ Колумбія не є штатом, тому на карті він сірий. Аляску й Гаваї показано врізками. Прапори зведено до пропорції 3:2, окрім Огайо та Род-Айленду. Прапори: Вікісховище, суспільне надбання. Карта: Бюро перепису населення США.'}}},
en: {
  title:'Flags and capitals', play:'Play', atlas:'Atlas', world:'Countries', us:'US states',
  setup:'Settings', q:'Game mode', prog:'Progress', grp:{flags:'Flags',maps:'Map',caps:'Capitals'}, region:'Region', answer:'Answer', pick:'Choose from four', recall:'Recall it yourself', lang:'Language',
  stat:'Learned: {0}. In progress: {1}. New: {2}.', day:'today {0} of {1} correct', day0:'not played today',
  info:'A mistake comes back in a minute; a correct answer comes back after longer and longer gaps: 10 minutes, a day, 3 days, a week, 3 weeks. Progress is saved on this device, separately in each browser.',
  offOk:'Ready to work offline.', offNo:'Offline mode is unavailable: open the page over https.',
  wipe:'Reset progress', wipe2:'Press again to erase everything',
  next:'Next', yes:'Correct', no:'No', mine:'You chose', show:'Show the answer', forgot:'Did not recall', knew:'Recalled', reply:'Answer',
  loading:'Loading the map…', mapfail:'The map could not be loaded. Reload the page.', none:'Nothing found.',
  flag:'Flag', opt:'Option {0}', map:'Map', zin:'Zoom in', zout:'Zoom out',
  offs:'Disable what I got right', offsHint:'What you got right does not come up again in this round, and turns green and inactive on the map. Mistakes come back.',
  zoom:'Zoom the map in', zoomHint:'Before a question the map flies to the right part of the world. Turn it off to see the whole map every time.',
  already:'Already correct: {0}',
  dunno:'I don’t know', right:'Correct answer',
  round:'Correct in this round: {0} of {1}.', again:'Start the round again', end:'Round complete: everything is correct',
  g:{world:{all:'Whole world',reg:{europe:'Europe',asia:'Asia',africa:'Africa',america:'Americas',oceania:'Oceania'},
    modes:{fc:'Flag → country',cf:'Country → flag',cs:'Country → capital',sc:'Capital → country',fs:'Flag → capital',mc:'Place on the map → country',cm:'Country → place on the map'},
    ask:{fc:'Whose flag is this?',cf:'Which flag belongs to this country?',cs:'What is the capital?',sc:'Which country has this capital?',fs:'What is the capital of this country?',mc:'Which country is highlighted?',cm:'Find on the map: {0}'},
    tap:'Tap a country on the map',hint:'Tap a country to see its name.',ph:'Country or capital',
    foot:'The list: 193 UN member states, plus Vatican City and Palestine. Flags are fitted to 4:3. Images: flag-icons (MIT licence). Map: Natural Earth, borders according to the Ukrainian position; grey territories are not on the list.'},
  us:{all:'All states',reg:{northeast:'Northeast',midwest:'Midwest',south:'South',west:'West'},
    modes:{fc:'Flag → state',cf:'State → flag',cs:'State → capital',sc:'Capital → state',fs:'Flag → capital',mc:'Place on the map → state',cm:'State → place on the map'},
    ask:{fc:'Whose flag is this?',cf:'Which flag belongs to this state?',cs:'What is the capital?',sc:'Which state has this capital?',fs:'What is the capital of this state?',mc:'Which state is highlighted?',cm:'Find on the map: {0}'},
    tap:'Tap a state on the map',hint:'Tap a state to see its name.',ph:'State or capital',
    foot:'The list: 50 states. The District of Columbia is not a state, so it is grey on the map. Alaska and Hawaii are insets. Flags are fitted to 3:2, except Ohio and Rhode Island. Flags: Wikimedia Commons, public domain. Map: US Census Bureau.'}}},
tr: {
  title:'Bayraklar ve başkentler', play:'Oyun', atlas:'Atlas', world:'Dünya ülkeleri', us:'ABD eyaletleri',
  setup:'Ayarlar', q:'Oyun modu', prog:'İlerleme', grp:{flags:'Bayraklar',maps:'Harita',caps:'Başkentler'}, region:'Bölge', answer:'Cevap', pick:'Dört seçenekten seç', recall:'Kendin hatırla', lang:'Dil',
  stat:'Öğrenilen: {0}. Öğreniliyor: {1}. Yeni: {2}.', day:'bugün doğru: {0} / {1}', day0:'bugün oynanmadı',
  info:'Yanlış cevap bir dakika sonra, doğru cevap ise giderek uzayan aralıklarla geri gelir: 10 dakika, 1 gün, 3 gün, 1 hafta, 3 hafta. İlerleme bu cihazda, her tarayıcı için ayrı kaydedilir.',
  offOk:'İnternetsiz çalışmaya hazır.', offNo:'Çevrimdışı mod kullanılamıyor: sayfayı https adresinden açın.',
  wipe:'İlerlemeyi sıfırla', wipe2:'Hepsini silmek için yeniden basın',
  next:'Devam', yes:'Doğru', no:'Yanlış', mine:'Sizin seçiminiz', show:'Cevabı göster', forgot:'Hatırlamadım', knew:'Hatırladım', reply:'Cevapla',
  loading:'Harita yükleniyor…', mapfail:'Harita yüklenemedi. Sayfayı yenileyin.', none:'Sonuç bulunamadı.',
  flag:'Bayrak', opt:'Seçenek {0}', map:'Harita', zin:'Yakınlaştır', zout:'Uzaklaştır',
  offs:'Bildiklerimi devre dışı bırak', offsHint:'Doğru bildikleriniz bu turda bir daha sorulmaz; haritada yeşile döner ve seçilemez. Yanlışlar geri gelir.',
  zoom:'Haritayı yakınlaştır', zoomHint:'Sorudan önce harita dünyanın ilgili bölümüne gider. Kapatırsanız her seferinde haritanın tamamı görünür.',
  already:'Zaten bilindi: {0}',
  dunno:'Bilmiyorum', right:'Doğru cevap',
  round:'Bu turda doğru: {0} / {1}.', again:'Turu yeniden başlat', end:'Tur tamamlandı: hepsi doğru',
  g:{world:{all:'Tüm dünya',reg:{europe:'Avrupa',asia:'Asya',africa:'Afrika',america:'Amerika',oceania:'Okyanusya'},
    modes:{fc:'Bayrak → ülke',cf:'Ülke → bayrak',cs:'Ülke → başkent',sc:'Başkent → ülke',fs:'Bayrak → başkent',mc:'Haritadaki yer → ülke',cm:'Ülke → haritadaki yer'},
    ask:{fc:'Bu hangi ülkenin bayrağı?',cf:'Bu ülkenin bayrağı hangisi?',cs:'Başkenti neresi?',sc:'Hangi ülkenin başkenti?',fs:'Bu ülkenin başkenti neresi?',mc:'Hangi ülke işaretli?',cm:'Haritada bulun: {0}'},
    tap:'Haritada bir ülkeye dokunun',hint:'Adını görmek için bir ülkeye dokunun.',ph:'Ülke veya başkent',
    foot:"Liste: BM üyesi 193 devlet ile Vatikan ve Filistin. Bayraklar 4:3 oranına getirildi. Görseller: flag-icons (MIT lisansı). Harita: Natural Earth, sınırlar Ukrayna'nın tutumuna göre; gri bölgeler listede yoktur."},
  us:{all:'Tüm eyaletler',reg:{northeast:'Kuzeydoğu',midwest:'Orta Batı',south:'Güney',west:'Batı'},
    modes:{fc:'Bayrak → eyalet',cf:'Eyalet → bayrak',cs:'Eyalet → başkent',sc:'Başkent → eyalet',fs:'Bayrak → başkent',mc:'Haritadaki yer → eyalet',cm:'Eyalet → haritadaki yer'},
    ask:{fc:'Bu hangi eyaletin bayrağı?',cf:'Bu eyaletin bayrağı hangisi?',cs:'Başkenti neresi?',sc:'Hangi eyaletin başkenti?',fs:'Bu eyaletin başkenti neresi?',mc:'Hangi eyalet işaretli?',cm:'Haritada bulun: {0}'},
    tap:'Haritada bir eyalete dokunun',hint:'Adını görmek için bir eyalete dokunun.',ph:'Eyalet veya başkent',
    foot:'Liste: 50 eyalet. Columbia Bölgesi eyalet olmadığı için haritada gridir. Alaska ve Hawaii ayrı gösterilir. Ohio ve Rhode Island dışındaki bayraklar 3:2 oranına getirildi. Bayraklar: Wikimedia Commons, kamu malı. Harita: ABD Nüfus Sayım Bürosu.'}}}
};
if (typeof module !== 'undefined') module.exports = { NAMES, UI };
