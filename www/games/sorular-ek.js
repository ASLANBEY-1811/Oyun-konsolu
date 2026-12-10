// Veri tablolarından otomatik soru üretimi. Tablolar elle hazırlanmıştır; sorular bu tablolardan kurulur.
(function(){
const B = window.SORU_BANKASI;
const pick = (arr, n, not) => { const a = arr.filter(x=>!not.includes(x)); for(let i=a.length-1;i>0;i--){ const j=(Math.random()*(i+1))|0; [a[i],a[j]]=[a[j],a[i]]; } return a.slice(0,n); };
// Sabit (her açılışta aynı) yanlış şık seçimi için basit tohumlu karıştırma
let seed = 1; const srnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;
const spick = (arr, n, not) => { const a = arr.filter(x=>!not.includes(x)); for(let i=a.length-1;i>0;i--){ const j=(srnd()*(i+1))|0; [a[i],a[j]]=[a[j],a[i]]; } return a.slice(0,n); };
const near = (v, lo, hi, spread) => { const s = new Set([v]); const out = []; let k = 0;
  while(out.length<3 && k++<200){ const d = ((srnd()*spread)|0)+1, x = v + (srnd()<.5?-d:d); if(x>=lo && x<=hi && !s.has(x)){ s.add(x); out.push(x); } }
  return out.map(String); };
const add = (cat, q) => B[cat].sorular.push(q);
// Türkçe ilgi eki: Almanya'nın, İran'ın, Çin'in, Peru'nun, KKTC'nin
function gen(w){
  if(w==="KKTC") return "KKTC'nin";
  const v = [...w.toLowerCase()].reverse().find(ch=>"aıoueiöü".includes(ch)) || "e";
  const ek = {a:"ın",ı:"ın",o:"un",u:"un",e:"in",i:"in",ö:"ün",ü:"ün"}[v];
  return w + "'" + ("aıoueiöü".includes(w.slice(-1).toLowerCase()) ? "n" : "") + ek;
}


// ---------- 1) Kur'an: 114 sure (Mushaf sırası) ve ayet sayıları ----------
const SURELER = ["Fâtiha","Bakara","Âl-i İmrân","Nisâ","Mâide","En'âm","A'râf","Enfâl","Tevbe","Yûnus","Hûd","Yûsuf","Ra'd","İbrâhîm","Hicr","Nahl","İsrâ","Kehf","Meryem","Tâhâ","Enbiyâ","Hac","Mü'minûn","Nûr","Furkân","Şuarâ","Neml","Kasas","Ankebût","Rûm","Lokmân","Secde","Ahzâb","Sebe'","Fâtır","Yâsîn","Sâffât","Sâd","Zümer","Mü'min (Ğâfir)","Fussilet","Şûrâ","Zuhruf","Duhân","Câsiye","Ahkâf","Muhammed","Fetih","Hucurât","Kâf","Zâriyât","Tûr","Necm","Kamer","Rahmân","Vâkıa","Hadîd","Mücâdele","Haşr","Mümtehine","Saf","Cuma","Münâfikûn","Teğâbün","Talâk","Tahrîm","Mülk","Kalem","Hâkka","Meâric","Nûh","Cin","Müzzemmil","Müddessir","Kıyâme","İnsan","Mürselât","Nebe'","Nâziât","Abese","Tekvîr","İnfitâr","Mutaffifîn","İnşikâk","Bürûc","Târık","A'lâ","Ğâşiye","Fecr","Beled","Şems","Leyl","Duhâ","İnşirâh","Tîn","Alak","Kadr","Beyyine","Zilzâl","Âdiyât","Kâria","Tekâsür","Asr","Hümeze","Fîl","Kureyş","Mâûn","Kevser","Kâfirûn","Nasr","Tebbet (Leheb)","İhlâs","Felak","Nâs"];
const AYET = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];
if(SURELER.length===114 && AYET.length===114 && AYET.reduce((a,b)=>a+b,0)===6236){
  SURELER.forEach((s,i)=>{
    add("kuran", [`${s} suresi, Mushaf sıralamasında kaçıncı suredir?`, String(i+1), ...near(i+1,1,114,6), `${s} suresi Mushaf'ta ${i+1}. sıradadır.`]);
    add("kuran", [`${s} suresi kaç ayettir?`, String(AYET[i]), ...near(AYET[i],3,286,Math.max(3,(AYET[i]*0.15)|0)), `${s} suresi ${AYET[i]} ayettir (yaygın Kûfe sayımı; Kur'an'ın toplam ayet sayısı 6236).`]);
    if(i>0) add("kuran", [`Mushaf sıralamasında ${s} suresinden hemen önce gelen sure hangisidir?`, SURELER[i-1], ...spick(SURELER.slice(Math.max(0,i-6), i+6), 3, [SURELER[i-1], s]), `Sıralama: ${SURELER[i-1]} (${i}) → ${s} (${i+1}).`]);
  });
}

// ---------- 2) Peygamberler ----------
B.peygamber = { ad:"Peygamberler", grup:"İslam", ikon:"✨", renk:"#c99a2e", sorular:[] };
const PEYG = ["Âdem","İdris","Nuh","Hud","Salih","İbrahim","Lut","İsmail","İshak","Yakub","Yusuf","Eyüp","Şuayb","Musa","Harun","Zülkifl","Davud","Süleyman","İlyas","Elyesa","Yunus","Zekeriya","Yahya","İsa","Muhammed"];
const SAHABE = ["Ebubekir","Ömer","Osman","Bilâl","Selmân","Hamza","Ammar","Mus'ab","Ebû Zer","Sa'd","Talha","Zübeyr","Muaz","Halid"];
PEYG.forEach(p=> add("peygamber", [`Hangisi Kur'an'da adı geçen 25 peygamberden biridir?`, "Hz. "+p, ...spick(SAHABE,3,[]).map(x=>"Hz. "+x), `Hz. ${p}, Kur'an'da adı geçen peygamberlerdendir. Diğer şıklar sahabe isimleridir.`]));
const PF = [
  ["Nuh","Tufan ve büyük gemiyi inşa etmesi"],["Yunus","Balığın karnında kalması"],["Eyüp","Hastalıklara karşı gösterdiği büyük sabır"],
  ["Yusuf","Kardeşlerince kuyuya atılıp sonra Mısır'da yönetici olması"],["Süleyman","Hayvanların dilini anlaması ve büyük hükümdarlığı"],
  ["Davud","Zebur'un indirilmesi ve demiri işlemesi"],["İbrahim","Ateşe atılıp ateşin ona serin gelmesi"],["Musa","Asasıyla denizin yarılması ve Firavun'a karşı mücadelesi"],
  ["İsa","Babasız dünyaya gelmesi"],["Salih","Semud kavmine mucize olarak gönderilen dişi deve"],["Hud","Âd kavmine gönderilmesi"],
  ["Şuayb","Medyen halkına gönderilmesi ve ölçü-tartıda hile yapmamayı öğütlemesi"],["Lut","Ahlaksızlıkları yüzünden helak edilen kavmi uyarması"],
  ["Zekeriya","İleri yaşta Hz. Yahya'nın babası olması"],["Harun","Hz. Musa'nın kardeşi ve yardımcısı olması"],["İsmail","Babası Hz. İbrahim ile Kâbe'yi inşa etmesi"],
  ["Yakub","Hz. Yusuf'un babası olması ve ondan ayrı düşünce gösterdiği sabır"],["Âdem","İlk insan ve ilk peygamber olması"],["Muhammed","Son peygamber (Hâtemü'l-enbiyâ) olması"],
];
const PN = PF.map(x=>x[0]);
PF.forEach(([p,f])=>{
  add("peygamber", [`"${f}" denince hangi peygamber akla gelir?`, "Hz. "+p, ...spick(PN,3,[p]).map(x=>"Hz. "+x), `Bu olay ve özellik Hz. ${p} ile ilgilidir.`]);
  add("peygamber", [`Hz. ${p} ile ilgili olarak bilinen özellik hangisidir?`, f, ...spick(PF.map(x=>x[1]),3,[f]), `Hz. ${p}: ${f}.`]);
});

// ---------- 3) Esmâ-i Hüsnâ ----------
const ESMA = [["Er-Rahmân","Dünyada bütün yaratılmışlara merhamet eden"],["Er-Rezzâk","Bütün canlıların rızkını veren"],["El-Hâlık","Yoktan var eden, yaratan"],["El-Gafûr","Günahları çokça bağışlayan"],
["Es-Semî'","Her şeyi işiten"],["El-Basîr","Her şeyi gören"],["El-Alîm","Her şeyi bilen"],["El-Hakîm","Her işi hikmetli olan"],["El-Kadîr","Her şeye gücü yeten"],
["El-Vedûd","Kullarını çok seven ve sevilmeye layık olan"],["El-Hayy","Diri, ölümsüz olan"],["El-Kayyûm","Varlığı kendinden olan ve her şeyi ayakta tutan"],["El-Adl","Mutlak adalet sahibi"],
["El-Kerîm","Cömertliği bol olan"],["El-Vehhâb","Karşılıksız bolca veren"],["El-Fettâh","Her türlü hayır kapısını açan"],["El-Mucîb","Dualara karşılık veren"],
["Es-Sabûr","Çok sabırlı olan, cezada acele etmeyen"],["El-Hafîz","Her şeyi koruyan"],["El-Muhyî","Can veren, dirilten"],["El-Ahad","Tek olan, eşi ve benzeri olmayan"],
["Es-Samed","Hiçbir şeye muhtaç olmayan, her şeyin O'na muhtaç olduğu"],["El-Evvel","Varlığının başlangıcı olmayan"],["El-Âhir","Varlığının sonu olmayan"],
["El-Hâdî","Hidayet veren, doğru yolu gösteren"],["El-Ganî","Hiçbir şeye ihtiyacı olmayan, zengin"],["El-Afüvv","Affı çok olan"],["El-Kuddûs","Her türlü eksiklikten uzak, tertemiz"],
["Es-Selâm","Esenlik veren, her türlü tehlikeden kurtaran"],["El-Vâhid","Bir olan"]];
ESMA.forEach(([n,m])=>{
  add("iman", [`"${n}" isminin anlamı hangisidir?`, m, ...spick(ESMA.map(x=>x[1]),3,[m]), `${n}: ${m}.`]);
  add("iman", [`"${m}" anlamına gelen Esmâ-i Hüsnâ hangisidir?`, n, ...spick(ESMA.map(x=>x[0]),3,[n]), `${m} anlamına gelen isim ${n}'dir.`]);
});

// ---------- 4) Hicri aylar ----------
const AYLAR = ["Muharrem","Safer","Rebîülevvel","Rebîülâhir","Cemâziyelevvel","Cemâziyelâhir","Recep","Şaban","Ramazan","Şevval","Zilkade","Zilhicce"];
AYLAR.forEach((a,i)=>{
  add("tarihislam", [`${a}, hicri takvimin kaçıncı ayıdır?`, String(i+1), ...near(i+1,1,12,3), `Hicri aylar: ${AYLAR.join(", ")}.`]);
  if(i<11) add("tarihislam", [`Hicri takvimde ${a} ayından sonra hangi ay gelir?`, AYLAR[i+1], ...spick(AYLAR,3,[AYLAR[i+1],a]), `${a} → ${AYLAR[i+1]}.`]);
});

// ---------- 5) Osmanlı padişahları ----------
const PAD = ["Osman Gazi","Orhan Gazi","I. Murad","I. Bayezid (Yıldırım)","I. Mehmed (Çelebi)","II. Murad","II. Mehmed (Fatih)","II. Bayezid","I. Selim (Yavuz)","I. Süleyman (Kanuni)","II. Selim","III. Murad","III. Mehmed","I. Ahmed","I. Mustafa","II. Osman (Genç)","IV. Murad","İbrahim","IV. Mehmed (Avcı)","II. Süleyman","II. Ahmed","II. Mustafa","III. Ahmed","I. Mahmud","III. Osman","III. Mustafa","I. Abdülhamid","III. Selim","IV. Mustafa","II. Mahmud","Abdülmecid","Abdülaziz","V. Murad","II. Abdülhamid","V. Mehmed (Reşad)","VI. Mehmed (Vahdeddin)"];
PAD.forEach((p,i)=>{
  add("tarih", [`${p}, Osmanlı Devleti'nin kaçıncı padişahıdır?`, String(i+1), ...near(i+1,1,36,4), `Tahta ilk çıkış sırasına göre ${p} ${i+1}. padişahtır. Osmanlı'da toplam 36 padişah hüküm sürmüştür.`]);
  if(i<35) add("tarih", [`Osmanlı padişahları sırasında ${p} → ? Bir sonraki padişah kimdir?`, PAD[i+1], ...spick(PAD.slice(Math.max(0,i-5), i+7),3,[PAD[i+1],p]), `${p} → ${PAD[i+1]}.`]);
});

// ---------- 6) Elementler ----------
const EL = [[1,"H","Hidrojen"],[2,"He","Helyum"],[3,"Li","Lityum"],[4,"Be","Berilyum"],[5,"B","Bor"],[6,"C","Karbon"],[7,"N","Azot"],[8,"O","Oksijen"],[9,"F","Flor"],[10,"Ne","Neon"],
[11,"Na","Sodyum"],[12,"Mg","Magnezyum"],[13,"Al","Alüminyum"],[14,"Si","Silisyum"],[15,"P","Fosfor"],[16,"S","Kükürt"],[17,"Cl","Klor"],[18,"Ar","Argon"],[19,"K","Potasyum"],[20,"Ca","Kalsiyum"],
[21,"Sc","Skandiyum"],[22,"Ti","Titanyum"],[23,"V","Vanadyum"],[24,"Cr","Krom"],[25,"Mn","Mangan"],[26,"Fe","Demir"],[27,"Co","Kobalt"],[28,"Ni","Nikel"],[29,"Cu","Bakır"],[30,"Zn","Çinko"],
[31,"Ga","Galyum"],[32,"Ge","Germanyum"],[33,"As","Arsenik"],[34,"Se","Selenyum"],[35,"Br","Brom"],[36,"Kr","Kripton"],[47,"Ag","Gümüş"],[50,"Sn","Kalay"],[53,"I","İyot"],[56,"Ba","Baryum"],
[74,"W","Tungsten"],[78,"Pt","Platin"],[79,"Au","Altın"],[80,"Hg","Cıva"],[82,"Pb","Kurşun"],[92,"U","Uranyum"]];
EL.forEach(([z,s,n])=>{
  add("kimya", [`${n} elementinin sembolü nedir?`, s, ...spick(EL.map(x=>x[1]),3,[s]), `${n}: ${s} (atom numarası ${z}).`]);
  add("kimya", [`Sembolü "${s}" olan element hangisidir?`, n, ...spick(EL.map(x=>x[2]),3,[n]), `${s} sembolü ${n} elementine aittir.`]);
  add("kimya", [`${n} elementinin atom numarası kaçtır?`, String(z), ...near(z,1,100,4), `${n} çekirdeğinde ${z} proton bulunur.`]);
});

// ---------- 7) İl plaka kodları ----------
const ILLER = ["Adana","Adıyaman","Afyonkarahisar","Ağrı","Amasya","Ankara","Antalya","Artvin","Aydın","Balıkesir","Bilecik","Bingöl","Bitlis","Bolu","Burdur","Bursa","Çanakkale","Çankırı","Çorum","Denizli","Diyarbakır","Edirne","Elazığ","Erzincan","Erzurum","Eskişehir","Gaziantep","Giresun","Gümüşhane","Hakkâri","Hatay","Isparta","Mersin","İstanbul","İzmir","Kars","Kastamonu","Kayseri","Kırklareli","Kırşehir","Kocaeli","Konya","Kütahya","Malatya","Manisa","Kahramanmaraş","Mardin","Muğla","Muş","Nevşehir","Niğde","Ordu","Rize","Sakarya","Samsun","Siirt","Sinop","Sivas","Tekirdağ","Tokat","Trabzon","Tunceli","Şanlıurfa","Uşak","Van","Yozgat","Zonguldak","Aksaray","Bayburt","Karaman","Kırıkkale","Batman","Şırnak","Bartın","Ardahan","Iğdır","Yalova","Karabük","Kilis","Osmaniye","Düzce"];
if(ILLER.length===81) ILLER.forEach((il,i)=>{
  const k = String(i+1).padStart(2,"0");
  add("cografya", [`${k} plaka kodu hangi ile aittir?`, il, ...spick(ILLER,3,[il]), `${k}: ${il}.`]);
  add("cografya", [`${il} ilinin plaka kodu kaçtır?`, k, ...near(i+1,1,81,6).map(x=>x.padStart(2,"0")), `${il}: ${k}.`]);
});

// ---------- 8) Başkentler ----------
B.baskent = { ad:"Ülkeler ve Başkentler", grup:"Genel", ikon:"🗺️", renk:"#2f9e8f", sorular:[] };
const BK = [["Almanya","Berlin"],["Fransa","Paris"],["İtalya","Roma"],["İspanya","Madrid"],["Portekiz","Lizbon"],["Birleşik Krallık","Londra"],["İrlanda","Dublin"],["Hollanda","Amsterdam"],["Belçika","Brüksel"],["İsviçre","Bern"],
["Avusturya","Viyana"],["Polonya","Varşova"],["Çekya","Prag"],["Slovakya","Bratislava"],["Macaristan","Budapeşte"],["Romanya","Bükreş"],["Bulgaristan","Sofya"],["Yunanistan","Atina"],["Sırbistan","Belgrad"],["Hırvatistan","Zagreb"],
["Bosna-Hersek","Saraybosna"],["Slovenya","Ljubljana"],["Arnavutluk","Tiran"],["Kuzey Makedonya","Üsküp"],["Karadağ","Podgorica"],["Kosova","Priştine"],["Moldova","Kişinev"],["Ukrayna","Kiev"],["Belarus","Minsk"],["Rusya","Moskova"],
["Litvanya","Vilnius"],["Letonya","Riga"],["Estonya","Tallinn"],["Finlandiya","Helsinki"],["İsveç","Stockholm"],["Norveç","Oslo"],["Danimarka","Kopenhag"],["İzlanda","Reykjavik"],["KKTC","Lefkoşa"],["Gürcistan","Tiflis"],
["Ermenistan","Erivan"],["Azerbaycan","Bakü"],["Kazakistan","Astana"],["Özbekistan","Taşkent"],["Türkmenistan","Aşkabat"],["Kırgızistan","Bişkek"],["Tacikistan","Duşanbe"],["Afganistan","Kabil"],["Pakistan","İslamabad"],["Hindistan","Yeni Delhi"],
["Bangladeş","Dakka"],["Nepal","Katmandu"],["Çin","Pekin"],["Japonya","Tokyo"],["Güney Kore","Seul"],["Kuzey Kore","Pyongyang"],["Moğolistan","Ulanbatur"],["Vietnam","Hanoi"],["Tayland","Bangkok"],["Malezya","Kuala Lumpur"],
["Filipinler","Manila"],["İran","Tahran"],["Irak","Bağdat"],["Suriye","Şam"],["Lübnan","Beyrut"],["Ürdün","Amman"],["Suudi Arabistan","Riyad"],["Yemen","Sana"],["Umman","Maskat"],["Birleşik Arap Emirlikleri","Abu Dabi"],
["Katar","Doha"],["Bahreyn","Manama"],["Mısır","Kahire"],["Libya","Trablus"],["Fas","Rabat"],["Sudan","Hartum"],["Etiyopya","Addis Ababa"],["Kenya","Nairobi"],["Nijerya","Abuja"],["Gana","Akra"],
["Senegal","Dakar"],["Somali","Mogadişu"],["Angola","Luanda"],["Mali","Bamako"],["Nijer","Niamey"],["Çad","Encamena"],["Kamerun","Yaoundé"],["Amerika Birleşik Devletleri","Washington"],["Kanada","Ottawa"],["Meksika","Meksiko"],
["Küba","Havana"],["Brezilya","Brasília"],["Arjantin","Buenos Aires"],["Şili","Santiago"],["Peru","Lima"],["Kolombiya","Bogotá"],["Venezuela","Karakas"],["Ekvador","Quito"],["Uruguay","Montevideo"],["Paraguay","Asunción"],
["Avustralya","Kanberra"],["Yeni Zelanda","Wellington"]];
BK.forEach(([u,b])=>{
  add("baskent", [`${gen(u)} başkenti neresidir?`, b, ...spick(BK.map(x=>x[1]),3,[b]), `${u} — başkent: ${b}.`]);
  add("baskent", [`${b} hangi ülkenin başkentidir?`, u, ...spick(BK.map(x=>x[0]),3,[u]), `${b}, ${gen(u)} başkentidir.`]);
});

// ---------- 9) Yazar ve eser ----------
const ESER = [["Safahat","Mehmet Akif Ersoy"],["Çalıkuşu","Reşat Nuri Güntekin"],["Yaprak Dökümü","Reşat Nuri Güntekin"],["Huzur","Ahmet Hamdi Tanpınar"],["Saatleri Ayarlama Enstitüsü","Ahmet Hamdi Tanpınar"],
["İnce Memed","Yaşar Kemal"],["Kuyucaklı Yusuf","Sabahattin Ali"],["Kürk Mantolu Madonna","Sabahattin Ali"],["İçimizdeki Şeytan","Sabahattin Ali"],["Sinekli Bakkal","Halide Edib Adıvar"],["Ateşten Gömlek","Halide Edib Adıvar"],
["Yaban","Yakup Kadri Karaosmanoğlu"],["Kiralık Konak","Yakup Kadri Karaosmanoğlu"],["Aşk-ı Memnu","Halit Ziya Uşaklıgil"],["Mai ve Siyah","Halit Ziya Uşaklıgil"],["Vatan yahut Silistre","Namık Kemal"],["İntibah","Namık Kemal"],
["Şair Evlenmesi","Şinasi"],["Araba Sevdası","Recaizade Mahmut Ekrem"],["Felatun Bey ile Rakım Efendi","Ahmet Mithat Efendi"],["Eylül","Mehmet Rauf"],["Rübab-ı Şikeste","Tevfik Fikret"],["Kendi Gök Kubbemiz","Yahya Kemal Beyatlı"],
["Çile","Necip Fazıl Kısakürek"],["Tutunamayanlar","Oğuz Atay"],["Benim Adım Kırmızı","Orhan Pamuk"],["Memleketimden İnsan Manzaraları","Nazım Hikmet"],["Fatih-Harbiye","Peyami Safa"],["Dokuzuncu Hariciye Koğuşu","Peyami Safa"],
["Devlet Ana","Kemal Tahir"],["Bereketli Topraklar Üzerinde","Orhan Kemal"],["Göl Saatleri","Ahmet Haşim"],["Han Duvarları","Faruk Nafiz Çamlıbel"],["Türkçülüğün Esasları","Ziya Gökalp"],["Kaşağı","Ömer Seyfettin"],
["Semaver","Sait Faik Abasıyanık"],["Leyla ile Mecnun","Fuzuli"],["Hüsn ü Aşk","Şeyh Galib"],["Seyahatname","Evliya Çelebi"],["Nutuk","Mustafa Kemal Atatürk"],["Kutadgu Bilig","Yusuf Has Hacib"],["Divan-ı Lügati't-Türk","Kaşgarlı Mahmud"],
["Atabetü'l-Hakayık","Edip Ahmet Yükneki"],["Muhakemetü'l-Lugateyn","Ali Şir Nevai"],["Sefiller","Victor Hugo"],["Suç ve Ceza","Dostoyevski"],["Savaş ve Barış","Tolstoy"],["Don Kişot","Cervantes"],["Hamlet","Shakespeare"],
["Dönüşüm","Franz Kafka"],["Küçük Prens","Antoine de Saint-Exupéry"],["Robinson Crusoe","Daniel Defoe"],["Martin Eden","Jack London"],["Şeker Portakalı","José Mauro de Vasconcelos"],["Hayvan Çiftliği","George Orwell"],
["1984","George Orwell"],["Faust","Goethe"],["Monte Kristo Kontu","Alexandre Dumas"],["Oliver Twist","Charles Dickens"],["Yüzyıllık Yalnızlık","Gabriel García Márquez"],["Simyacı","Paulo Coelho"]];
const YAZ = [...new Set(ESER.map(x=>x[1]))];
ESER.forEach(([e,y])=> add("edebiyat", [`"${e}" adlı eserin yazarı kimdir?`, y, ...spick(YAZ,3,[y]), `${e} — ${y}.`]));
})();
