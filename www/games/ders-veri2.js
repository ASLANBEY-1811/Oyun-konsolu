// Ders Pratik ek alıştırmalar (sonsuz üretilen)
(function(){
const D = window.DERSLER; if(!D) return;
const R = n => (Math.random()*n)|0, rr = (a,b) => a + R(b-a+1), one = a => a[R(a.length)];
const shuf = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=R(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const others = (pool, n, not) => shuf([...new Set(pool)].filter(x=>!not.includes(x))).slice(0,n);
const fx = v => typeof v==="number" && !Number.isInteger(v) ? String(+v.toFixed(3)).replace(".",",") : String(v);
function nums(ans, spread, min){ min = min==null ? 0 : min; const s = new Set([ans]), o = []; let k = 0; while(o.length<3 && k++<300){ const v = ans + rr(1,Math.max(1,spread))*(Math.random()<.5?-1:1); if(v>=min && !s.has(v)){ s.add(v); o.push(v); } } let x = ans+1; while(o.length<3){ if(!s.has(x)){ o.push(x); s.add(x);} x++; } return o; }
const Q = (q, ans, wrongs, exp, extra) => Object.assign({q, ans:fx(ans), opts:shuf([...new Set([fx(ans), ...wrongs.map(fx)])]), exp}, extra||{});
const pairQ = (rows, qa, qb, expf) => () => { const [a,b] = one(rows); const okB = rows.filter(r=>r[0]===a).map(r=>r[1]), okA = rows.filter(r=>r[1]===b).map(r=>r[0]);
  return Math.random()<.5 ? Q(qa(a), b, others(rows.map(r=>r[1]),3,okB), expf(a,b)) : Q(qb(b), a, others(rows.map(r=>r[0]),3,okA), expf(a,b)); };
const add = (sub, arr) => D[sub].modlar.push(...arr);

// ===== TÜRKÇE =====
const YUMUSAMA = [["kitap","kitabı"],["ağaç","ağacı"],["kanat","kanadı"],["çocuk","çocuğu"],["renk","rengi"],["dolap","dolabı"],["kazak","kazağı"],["bıçak","bıçağı"],["yaprak","yaprağı"],["kulak","kulağı"],["sokak","sokağı"],["toprak","toprağı"],["kayık","kayığı"],["ekmek","ekmeği"],["köpek","köpeği"],["armut","armudu"],["tabak","tabağı"],["çiçek","çiçeği"],["bardak","bardağı"],["kaşık","kaşığı"],["ayak","ayağı"],["mektup","mektubu"],["kılıç","kılıcı"],["bilek","bileği"]];
const NOKTA = [["Bu akşam bize gelecek misin","?"],["Kitabımı masanın üstüne bıraktım",". "],["Eyvah, otobüsü kaçırdık","!"],["Yarın hava güzel olacak mı","?"],["Ne güzel bir manzara","!"],["Okul saat sekizde başlıyor","."],["Hangi kitabı okumak istersin","?"],["Aman dikkat et","!"],["Annem pazardan meyve aldı","."],["Kaç yaşındasın","?"],["Yaşasın, tatil başladı","!"],["Ödevlerimi bitirdim","."]].map(x=>[x[0], x[1].trim()]);
const BIR = ["","bir","iki","üç","dört","beş","altı","yedi","sekiz","dokuz"], ON = ["","on","yirmi","otuz","kırk","elli","altmış","yetmiş","seksen","doksan"];
function yaziyla(n){ if(n===0) return "sıfır"; const p = []; const th = Math.floor(n/1000), h = Math.floor(n%1000/100), t = Math.floor(n%100/10), u = n%10;
  if(th) p.push(th===1 ? "bin" : yaziyla(th)+" bin"); if(h) p.push(h===1 ? "yüz" : BIR[h]+" yüz"); if(t) p.push(ON[t]); if(u) p.push(BIR[u]); return p.join(" "); }
add("turkce", [
  {id:"yumusama", ad:"Ünsüz Yumuşaması", gen:()=>{ const [k,y] = one(YUMUSAMA); const v = y.slice(-1); const w = [k+v, k.slice(0,-1)+v, y.slice(0,-1)+(v==="ı"?"i":v==="i"?"ı":v==="u"?"ü":"u")].filter(x=>x!==y);
    return Q(`<b>"${k}"</b> kelimesine "-ı, -i, -u, -ü" eki getirildiğinde doğru yazım hangisidir?`, y, w, `p, ç, t, k ile biten çok heceli kelimeler ünlüyle başlayan bir ek alınca sonları b, c, d, ğ (g) olur: ${k} → ${y}.`); }},
  {id:"noktalama", ad:"Noktalama İşaretleri", gen:()=>{ const [c,p] = one(NOKTA); return Q(`Cümlenin sonuna hangi noktalama işareti gelmelidir?<br><b>"${c}…"</b>`, p, others([".","?","!","…"],3,[p]), p==="?" ? "Soru bildiren cümlelerin sonuna soru işareti konur." : p==="!" ? "Sevinç, korku, şaşkınlık gibi duyguları bildiren cümlelerin sonuna ünlem konur." : "Tamamlanmış yargı bildiren cümlelerin sonuna nokta konur."); }},
  {id:"sayiyazim", ad:"Sayıların Yazımı", gen:lv=>{ const n = rr(11, [99,999,9999,9999,99999][lv-1]); const a = yaziyla(n); const w = [a.replace(/ /g,""), yaziyla(n+rr(1,9)), yaziyla(Math.max(1,n-rr(10,90)))]; return Q(`<b class="big2">${n.toLocaleString("tr-TR")}</b> sayısının yazıyla doğru yazılışı hangisidir?`, a, w, `Türkçede sayılar ayrı yazılır: "${a}".`); }},
]);

// ===== MATEMATİK =====
function saatSvg(h, m){ const ha = ((h%12)+m/60)*30, ma = m*6; const P = (a,l) => [50+l*Math.sin(a*Math.PI/180), 50-l*Math.cos(a*Math.PI/180)];
  const [hx,hy] = P(ha,24), [mx,my] = P(ma,36);
  return `<svg viewBox="0 0 100 100" style="width:150px"><circle cx="50" cy="50" r="46" fill="#fffdf5" stroke="#1b2140" stroke-width="3"/>${[...Array(12)].map((_,i)=>{ const [x,y] = P(i*30+30,37); return `<text x="${x}" y="${y+3.5}" font-size="9" text-anchor="middle" font-weight="800" fill="#1b2140" font-family="system-ui">${i+1}</text>`; }).join("")}${[...Array(60)].map((_,i)=>{ const [a,b] = P(i*6,44), [c,d] = P(i*6, i%5?42:40); return `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#1b2140" stroke-width="${i%5?0.6:1.4}"/>`; }).join("")}<line x1="50" y1="50" x2="${hx}" y2="${hy}" stroke="#1b2140" stroke-width="4" stroke-linecap="round"/><line x1="50" y1="50" x2="${mx}" y2="${my}" stroke="#e0484f" stroke-width="2.5" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#1b2140"/></svg>`; }
const f2 = n => String(n).padStart(2,"0");
function romen(n){ const T = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]]; let s = ""; for(const [v,r] of T) while(n>=v){ s+=r; n-=v; } return s; }
function koordSvg(x, y){ const sc = 9, c = 50; let s = `<svg viewBox="0 0 100 100" style="width:170px;background:#fff;border-radius:10px">`; for(let i=-5;i<=5;i++){ s += `<line x1="${c+i*sc}" y1="5" x2="${c+i*sc}" y2="95" stroke="#e3e7f2"/><line x1="5" y1="${c+i*sc}" x2="95" y2="${c+i*sc}" stroke="#e3e7f2"/>`; }
  s += `<line x1="5" y1="${c}" x2="95" y2="${c}" stroke="#1b2140" stroke-width="1.5"/><line x1="${c}" y1="5" x2="${c}" y2="95" stroke="#1b2140" stroke-width="1.5"/><text x="93" y="${c-3}" font-size="7" font-weight="800">x</text><text x="${c+3}" y="10" font-size="7" font-weight="800">y</text><circle cx="${c+x*sc}" cy="${c-y*sc}" r="3.5" fill="#e0484f"/><text x="${c+x*sc+5}" y="${c-y*sc-4}" font-size="8" font-weight="900" fill="#e0484f">A</text></svg>`; return s; }
add("matematik", [
  {id:"saat", ad:"Saat Okuma", gen:lv=>{ const h = rr(1,12), m = lv<=1 ? 0 : lv<=2 ? one([0,30]) : lv<=3 ? R(4)*15 : R(12)*5; const a = `${f2(h)}:${f2(m)}`; const w = [`${f2(m===0?12:Math.min(12, Math.max(1, m/5|0)))}:${f2((h%12)*5)}`, `${f2(h%12+1)}:${f2(m)}`, `${f2(h)}:${f2((m+15)%60)}`].filter(x=>x!==a); return Q("Saat kaçı gösteriyor?", a, w, `Kısa (siyah) akrep saati, uzun (kırmızı) yelkovan dakikayı gösterir: ${a}.`, {vis:saatSvg(h,m)}); }},
  {id:"romen", ad:"Romen Rakamları", gen:lv=>{ const n = rr(1, [12,40,100,500,2026][lv-1]); return Math.random()<.5 ? Q(`<b class="big2">${romen(n)}</b> kaçtır?`, n, nums(n, Math.max(2,(n*.2)|0), 1), `${romen(n)} = ${n}`) : Q(`<b class="big2">${n}</b> sayısı Romen rakamıyla nasıl yazılır?`, romen(n), nums(n, Math.max(2,(n*.15)|0), 1).map(romen), `${n} = ${romen(n)}`); }},
  {id:"ondalik", ad:"Ondalık Sayılar", gen:lv=>{ const a = rr(1, 9*lv*10)/10, b = rr(1, 9*lv*10)/10, op = one(["+","−"]); const r = op==="+" ? +(a+b).toFixed(1) : +(Math.max(a,b)-Math.min(a,b)).toFixed(1); const [x,y] = op==="+" ? [a,b] : [Math.max(a,b),Math.min(a,b)];
    return Q(`<b class="big2">${fx(x)} ${op} ${fx(y)} = ?</b>`, r, [r+0.1, r-0.1, r+1, r*10].map(v=>+v.toFixed(1)).filter(v=>v>=0), `Virgüller alt alta gelecek şekilde işlem yapılır: ${fx(r)}.`); }},
  {id:"yuvarla", ad:"Yuvarlama", gen:lv=>{ const n = rr(11, 9999), b = one([10,100,1000].filter(x=>x<n)); const r = Math.round(n/b)*b; return Q(`<b>${n}</b> sayısını en yakın <b>${b === 10 ? "onluğa" : b===100 ? "yüzlüğe" : "binliğe"}</b> yuvarla.`, r, [r+b, Math.max(0,r-b), Math.floor(n/b)*b===r ? Math.ceil(n/b)*b : Math.floor(n/b)*b].filter(x=>x!==r), `${n} → ${r}. Yuvarlanan basamağın sağındaki rakam 5 ve üzeriyse yukarı, değilse aşağı yuvarlanır.`); }},
  {id:"ortalama", ad:"Aritmetik Ortalama", gen:lv=>{ const k = rr(3, 3+lv), avg = rr(5, 20*lv); const arr = [...Array(k-1)].map(()=>rr(1, avg*2)); let last = avg*k - arr.reduce((a,b)=>a+b,0); if(last<0) return D.matematik.modlar.find(m=>m.id==="ortalama").gen(lv); arr.push(last);
    return Q(`<b>${shuf(arr).join(", ")}</b><br>sayılarının aritmetik ortalaması kaçtır?`, avg, nums(avg, 4, 0), `Toplam ${avg*k}, sayı adedi ${k}: ${avg*k} ÷ ${k} = ${avg}.`); }},
  {id:"tamsayi", ad:"Tam Sayılarla İşlemler", gen:lv=>{ const a = rr(-10*lv, 10*lv), b = rr(-10*lv, 10*lv), op = one(["+","−","×"]); const r = op==="+" ? a+b : op==="−" ? a-b : a*b; const p = x => x<0 ? `(${x})` : x;
    return Q(`<b class="big2">${p(a)} ${op} ${p(b)} = ?</b>`, r, [-r, r+rr(1,5), r-rr(1,5)].filter(x=>x!==r), op==="×" ? `İşaretler aynıysa sonuç pozitif, farklıysa negatiftir: ${r}.` : `Sonuç: ${r}.`); }},
  {id:"koordinat", ad:"Koordinat Sistemi", gen:()=>{ const NZ = [-4,-3,-2,-1,1,2,3,4]; const x = one(NZ); let y; do { y = one(NZ); } while(Math.abs(y)===Math.abs(x)); const a = `(${x}, ${y})`; return Q("A noktasının koordinatları nedir?", a, [`(${y}, ${x})`, `(${-x}, ${y})`, `(${x}, ${-y})`].filter(t=>t!==a), `Önce yatay (x), sonra dikey (y) eksen okunur: A${a}.`, {vis:koordSvg(x,y)}); }},
  {id:"olasilik", ad:"Olasılık", gen:()=>{ const t = R(3);
    if(t===0){ const ev = one([["çift sayı gelme",3],["3'ten büyük sayı gelme",3],["6 gelme",1],["asal sayı gelme",3],["5 veya 6 gelme",2]]); const g = (a,b)=>b?g(b,a%b):a; const k = g(ev[1],6); return Q(`Bir zar atıldığında <b>${ev[0]}</b> olasılığı nedir?`, `${ev[1]/k}/${6/k}`, ["1/6","1/2","1/3","2/3","5/6"].filter(x=>x!==`${ev[1]/k}/${6/k}`).slice(0,3), `İstenen durum sayısı ${ev[1]}, tüm durumlar 6: ${ev[1]}/6 = ${ev[1]/k}/${6/k}.`); }
    if(t===1){ const r = rr(1,8), m = rr(1,8); return Q(`Torbada ${r} kırmızı ve ${m} mavi top var. Rastgele çekilen topun <b>kırmızı</b> olma olasılığı nedir?`, `${r}/${r+m}`, [`${m}/${r+m}`, `${r}/${m}`, `1/${r+m}`].filter(x=>x!==`${r}/${r+m}`), `Kırmızı top sayısı / toplam top sayısı = ${r}/${r+m}.`); }
    return Q("Bir madeni para atıldığında <b>yazı</b> gelme olasılığı nedir?", "1/2", ["1/4","1","1/3"], "İki eşit olası durum vardır (yazı, tura): 1/2."); }},
]);

// ===== FEN =====
const MAKINE = [["Kaldıraç","Tahterevalli"],["Makara","Bayrak direği ipi"],["Eğik düzlem","Rampa"],["Çıkrık","Kuyu çıkrığı"],["Vida","Cıvata"],["Kama","Balta"],["Dişli çark","Bisiklet vitesi"]];
const ISIKSES = [["Işık boşlukta yayılır mı?","Evet",["Hayır","Sadece gündüz","Sadece suda"],"Işık boşlukta yayılır; Güneş ışığı uzay boşluğundan geçerek bize ulaşır."],["Ses boşlukta yayılır mı?","Hayır",["Evet","Sadece gece","Sadece yavaşça"],"Ses yayılmak için maddesel bir ortama ihtiyaç duyar."],["Ses en hızlı hangi ortamda yayılır?","Katı",["Sıvı","Gaz","Boşluk"],"Ses katılarda sıvılardan, sıvılarda gazlardan daha hızlı yayılır."],["Işığın bir yüzeye çarpıp geri dönmesine ne denir?","Yansıma",["Kırılma","Soğurma","Yankı"],"Aynalar ışığı düzgün yansıtır."],["Işığın farklı ortama geçerken yön değiştirmesine ne denir?","Kırılma",["Yansıma","Yankı","Gölge"],"Suya batırılmış kalemin kırık görünmesi kırılmadandır."],["Beyaz ışık prizmadan geçince ne oluşur?","Renklerine ayrılır",["Kaybolur","Siyaha döner","Sese dönüşür"],"Beyaz ışık gökkuşağı renklerinden oluşur."],["Sesin bir engele çarpıp geri dönmesine ne denir?","Yankı",["Kırılma","Gölge","Titreşim"],"Dağlarda duyulan yankı buna örnektir."],["Işığı geçirmeyen maddelerin arkasında oluşan karanlık bölgeye ne denir?","Gölge",["Yankı","Yansıma","Tutulma"],"Opak maddeler ışığı geçirmez ve gölge oluşturur."]];
add("fen", [
  {id:"sicaklik", ad:"Sıcaklık Dönüşümü", gen:()=>{ if(Math.random()<.5){ const c = rr(-20, 100); return Q(`<b>${c} °C</b> kaç Kelvin'dir?`, c+273, nums(c+273, 10, 200), `K = °C + 273 → ${c} + 273 = ${c+273} K`); }
    const c = rr(-4, 20)*5, f = c*9/5+32; return Q(`<b>${c} °C</b> kaç °F'tır?`, f, nums(f, 9, -40), `°F = °C × 9/5 + 32 → ${c} × 1,8 + 32 = ${f} °F`); }},
  {id:"makine", ad:"Basit Makineler", gen:pairQ(MAKINE, a=>`Hangisi <b>${a.toLocaleLowerCase("tr")}</b> türünde bir basit makine örneğidir?`, b=>`<b>${b}</b> hangi basit makine türüne örnektir?`, (a,b)=>`${b} → ${a}.`)},
  {id:"isikses", ad:"Işık ve Ses", gen:()=>{ const q = one(ISIKSES); return Q(q[0], q[1], q[2], q[3]); }},
  {id:"hizfen", ad:"Kuvvet ve Hareket", gen:lv=>{ const t = R(2);
    if(t===0){ const m = rr(2, 10*lv), a = rr(1, 5+lv); return Q(`Kütlesi ${m} kg olan cisme ${a} m/s² ivme kazandıran net kuvvet kaç Newton'dur?`, m*a, nums(m*a, Math.max(3,(m*a*.2)|0), 1), `F = m × a = ${m} × ${a} = ${m*a} N`); }
    const yol = rr(2, 20)*10, sure = rr(2, 10); if(yol%sure) return D.fen.modlar.find(x=>x.id==="hizfen").gen(lv); return Q(`${yol} metre yolu ${sure} saniyede alan koşucunun ortalama hızı kaç m/s'dir?`, yol/sure, nums(yol/sure, 4, 1), `Hız = yol ÷ zaman = ${yol} ÷ ${sure} = ${yol/sure} m/s`); }},
]);

// ===== SOSYAL =====
const KITA = [["Türkiye","Asya ve Avrupa"],["Almanya","Avrupa"],["Fransa","Avrupa"],["İtalya","Avrupa"],["Norveç","Avrupa"],["Japonya","Asya"],["Çin","Asya"],["Hindistan","Asya"],["Kazakistan","Asya"],["Endonezya","Asya"],["Mısır","Afrika"],["Nijerya","Afrika"],["Kenya","Afrika"],["Fas","Afrika"],["Güney Afrika","Afrika"],["Brezilya","Güney Amerika"],["Arjantin","Güney Amerika"],["Şili","Güney Amerika"],["Kanada","Kuzey Amerika"],["Meksika","Kuzey Amerika"],["ABD","Kuzey Amerika"],["Avustralya","Okyanusya"],["Yeni Zelanda","Okyanusya"]];
const ILLER = ["Adana","Adıyaman","Afyonkarahisar","Ağrı","Amasya","Ankara","Antalya","Artvin","Aydın","Balıkesir","Bilecik","Bingöl","Bitlis","Bolu","Burdur","Bursa","Çanakkale","Çankırı","Çorum","Denizli","Diyarbakır","Edirne","Elazığ","Erzincan","Erzurum","Eskişehir","Gaziantep","Giresun","Gümüşhane","Hakkâri","Hatay","Isparta","Mersin","İstanbul","İzmir","Kars","Kastamonu","Kayseri","Kırklareli","Kırşehir","Kocaeli","Konya","Kütahya","Malatya","Manisa","Kahramanmaraş","Mardin","Muğla","Muş","Nevşehir","Niğde","Ordu","Rize","Sakarya","Samsun","Siirt","Sinop","Sivas","Tekirdağ","Tokat","Trabzon","Tunceli","Şanlıurfa","Uşak","Van","Yozgat","Zonguldak","Aksaray","Bayburt","Karaman","Kırıkkale","Batman","Şırnak","Bartın","Ardahan","Iğdır","Yalova","Karabük","Kilis","Osmaniye","Düzce"];
const YON = ["Kuzey","Kuzeydoğu","Doğu","Güneydoğu","Güney","Güneybatı","Batı","Kuzeybatı"];
add("sosyal", [
  {id:"kita", ad:"Ülkeler ve Kıtalar", gen:()=>{ const [u,k] = one(KITA); return Q(`<b>${u}</b> hangi kıtada yer alır?`, k, others(["Avrupa","Asya","Afrika","Güney Amerika","Kuzey Amerika","Okyanusya","Asya ve Avrupa"],3,[k]), `${u}: ${k}.`); }},
  {id:"plaka", ad:"İl Plaka Kodları", gen:()=>{ const i = R(81), k = String(i+1).padStart(2,"0"); return Math.random()<.5 ? Q(`<b>${k}</b> plaka kodu hangi ile aittir?`, ILLER[i], others(ILLER,3,[ILLER[i]]), `${k}: ${ILLER[i]}`) : Q(`<b>${ILLER[i]}</b> ilinin plaka kodu kaçtır?`, k, others([...Array(81).keys()].map(x=>x+1).filter(x=>Math.abs(x-i-1)<=12),3,[i+1]).map(x=>String(x).padStart(2,"0")), `${ILLER[i]}: ${k}`); }},
  {id:"yon", ad:"Yön Bulma", gen:()=>{ const i = R(8), t = R(2);
    if(t===0) return Q(`<b>${YON[i]}</b> yönünün tam tersi hangisidir?`, YON[(i+4)%8], others(YON,3,[YON[(i+4)%8],YON[i]]), `Yön gülünde karşılıklı yönler: ${YON[i]} ↔ ${YON[(i+4)%8]}.`);
    const k = one([2,6]); return Q(`<b>${YON[i]}</b> yönüne bakan biri <b>${k===2?"sağına":"soluna"}</b> 90° dönerse hangi yöne bakar?`, YON[(i+k)%8], others(YON,3,[YON[(i+k)%8]]), `Sağa 90° dönmek yön gülünde iki adım saat yönünde ilerlemektir.`); }},
]);

// ===== TARİH =====
const KISI = [["Kâzım Karabekir","Doğu Cephesi komutanı"],["İsmet İnönü","Türkiye'nin 2. Cumhurbaşkanı ve Lozan'daki baş temsilci"],["Fevzi Çakmak","Milli Mücadele'de Genelkurmay Başkanı"],["Hasan Tahsin","İzmir'in işgalinde düşmana ilk kurşunu atan gazeteci"],["Nene Hatun","Erzurum'u savunan kahraman kadın"],["Şahin Bey","Antep savunmasının kahramanı"],["Sütçü İmam","Maraş'ta direnişi başlatan kahraman"],["Halide Edib Adıvar","Sultanahmet mitinginde konuşan yazar"],["Mehmet Akif Ersoy","İstiklal Marşı'nın şairi"],["Mustafa Kemal Atatürk","Türkiye Cumhuriyeti'nin kurucusu ve ilk Cumhurbaşkanı"],["Seyit Onbaşı","Çanakkale'de top mermisini sırtında taşıyan asker"],["Kara Fatma","Milli Mücadele'de milis müfrezesi kuran kadın kahraman"]];
const ANT = [["Lozan Antlaşması","1923"],["Mudanya Ateşkes Antlaşması","1922"],["Mondros Ateşkes Antlaşması","1918"],["Sevr Antlaşması","1920"],["Ankara Antlaşması (Fransa ile)","1921"],["Kars Antlaşması","1921"],["Karlofça Antlaşması","1699"],["Küçük Kaynarca Antlaşması","1774"],["Paris Antlaşması","1856"]];
add("tarih", [
  {id:"kisi", ad:"Milli Mücadele Kahramanları", gen:pairQ(KISI, a=>`<b>${a}</b> kimdir?`, b=>`"${b}" kimdir?`, (a,b)=>`${a}: ${b}.`)},
  {id:"antlasma", ad:"Antlaşmalar", gen:()=>{ const [a,y] = one(ANT); return Q(`<b>${a}</b> hangi yılda imzalanmıştır?`, y, others(ANT.map(x=>x[1]),3,[y]), `${a}: ${y}.`); }},
]);

// ===== MÜZİK (kulak) =====
const NOTALAR = [["Do",261.63],["Re",293.66],["Mi",329.63],["Fa",349.23],["Sol",392.00],["La",440.00],["Si",493.88],["Do",523.25]];
add("muzik", [
  {id:"calgikulak", ad:"Hangi Çalgı Çalıyor?", gen:()=>{ const C = [["piyano","Piyano"],["baglama","Bağlama"],["gitar","Gitar"],["keman","Keman"],["ney","Ney"]]; const [k,ad] = one(C); const base = one([261.63,293.66,329.63,392]);
    return Q("🎧 Dinle: Hangi çalgı çalıyor?", ad, others(C.map(x=>x[1]),3,[ad]), `Bu ses ${ad} sesiydi. Telli çalgılar (bağlama, gitar) tıngırdayarak söner; keman ve ney sesi uzun süre devam ettirebilir.`, {audio:[[base,0.6,k],[base*1.25,0.6,k],[base*1.5,0.9,k]], vis:'<div class="listen">🎧</div>'}); }},
  {id:"akor", ad:"Neşeli mi Hüzünlü mü?", gen:()=>{ const root = one([261.63,293.66,329.63,349.23,392]), maj = Math.random()<.5; const third = root*Math.pow(2,(maj?4:3)/12), fifth = root*Math.pow(2,7/12);
    return Q("🎧 Dinle: Bu akor nasıl bir duygu veriyor?", maj?"Neşeli (majör)":"Hüzünlü (minör)", [maj?"Hüzünlü (minör)":"Neşeli (majör)"], maj ? "Majör akorlar genellikle aydınlık ve neşeli duyulur." : "Minör akorlar genellikle hüzünlü ve karanlık duyulur.", {audio:[[[root,third,fifth],1.4]], vis:'<div class="listen">🎹</div>'}); }},
  {id:"yon", ad:"Melodi Yönü", gen:()=>{ const t = R(3), i = rr(0,4); const seq = t===0 ? [i,i+1,i+2,i+3] : t===1 ? [i+3,i+2,i+1,i] : [i,i,i,i]; const ans = ["Yükseliyor (inceliyor)","Alçalıyor (kalınlaşıyor)","Aynı kalıyor"][t];
    return Q("🎧 Dinle: Melodi nasıl ilerliyor?", ans, ["Yükseliyor (inceliyor)","Alçalıyor (kalınlaşıyor)","Aynı kalıyor"].filter(x=>x!==ans), `Notalar: ${seq.map(k=>NOTALAR[k][0]).join(" → ")}.`, {audio:seq.map(k=>[NOTALAR[k][1],0.4]), vis:'<div class="listen">🎵</div>'}); }},
  {id:"notakulak", ad:"Notayı Kulaktan Bul", gen:()=>{ const k = R(7); return Q(`🎧 Önce <b>Do</b> çalacak, sonra gizli nota. Gizli nota hangisi?`, NOTALAR[k][0], others(NOTALAR.slice(0,7).map(x=>x[0]),3,[NOTALAR[k][0]]), `Gizli nota ${NOTALAR[k][0]} idi. Do'dan itibaren saymak kulağını geliştirir.`, {audio:[[261.63,0.6],[0,0.35],[NOTALAR[k][1],0.8]], vis:'<div class="listen">👂</div>'}); }},
]);

// ===== GÖRSEL SANATLAR =====
const SEKIL = [["Üçgen",3],["Kare",4],["Beşgen",5],["Altıgen",6],["Yedigen",7],["Sekizgen",8]];
function cokgen(n, rot){ const p = [...Array(n)].map((_,i)=>{ const a = rot + i*2*Math.PI/n; return `${50+40*Math.cos(a)},${50+40*Math.sin(a)}`; }).join(" "); return `<svg viewBox="0 0 100 100" style="width:130px"><polygon points="${p}" fill="#ffd34d" stroke="#1b2140" stroke-width="3"/></svg>`; }
function simetri(){ const sym = Math.random()<.5, g = [...Array(5)].map(()=>[...Array(5)].map(()=>Math.random()<.45));
  for(let r=0;r<5;r++) for(let c=0;c<2;c++) g[r][4-c] = g[r][c];
  if(!sym){ const r = R(5), c = one([0,1,3,4]); g[r][c] = !g[r][c]; }
  const s = `<svg viewBox="0 0 100 100" style="width:150px">${g.map((row,r)=>row.map((v,c)=>`<rect x="${c*20+1}" y="${r*20+1}" width="18" height="18" rx="3" fill="${v?"#6a3fd6":"#eef0f8"}"/>`).join("")).join("")}<line x1="50" y1="0" x2="50" y2="100" stroke="#e0484f" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`;
  return Q("Kırmızı kesikli çizgiye göre desen <b>simetrik</b> mi?", sym?"Evet, simetrik":"Hayır, simetrik değil", [sym?"Hayır, simetrik değil":"Evet, simetrik"], sym ? "Çizginin iki yanı birbirinin ayna görüntüsü." : "Bir kare ayna görüntüsünde karşılığıyla eşleşmiyor.", {vis:s}); }
function acikKoyu(lv){ const h = R(360), l1 = rr(25,75), d = [30,22,15,10,6][lv-1]; const l2 = l1 + (Math.random()<.5?d:-d); const ans = l1>l2 ? "Soldaki" : "Sağdaki";
  return Q("Hangi renk daha <b>açıktır</b>?", ans, [ans==="Soldaki"?"Sağdaki":"Soldaki"], "Açık renkler daha çok beyaz içerir; koyu renkler siyaha yakındır.", {vis:`<div class="mix"><span class="sw" style="background:hsl(${h},65%,${l1}%)"></span><b>·</b><span class="sw" style="background:hsl(${h},65%,${l2}%)"></span></div>`}); }
add("resim", [
  {id:"sekil", ad:"Geometrik Şekiller", gen:()=>{ const [ad,n] = one(SEKIL); return Math.random()<.5 ? Q("Bu şeklin adı nedir?", ad, others(SEKIL.map(x=>x[0]),3,[ad]), `${ad}: ${n} kenarlı çokgen.`, {vis:cokgen(n, -Math.PI/2)}) : Q("Bu şeklin kaç kenarı vardır?", n, others(SEKIL.map(x=>x[1]),3,[n]), `${ad}: ${n} kenar.`, {vis:cokgen(n, Math.random()*6)}); }},
  {id:"simetri", ad:"Simetri", gen:simetri},
  {id:"tonlar", ad:"Açık - Koyu Tonlar", gen:acikKoyu},
]);

// ===== ZEKA VE MANTIK (yeni ders) =====
const KAT = {"meyve":["elma","armut","kiraz","üzüm","muz","çilek","kayısı","incir"],"hayvan":["aslan","kedi","at","fil","tavşan","kurt","zürafa","ayı"],"renk":["kırmızı","mavi","yeşil","sarı","mor","turuncu","pembe","beyaz"],"meslek":["doktor","öğretmen","avukat","aşçı","pilot","terzi","berber","polis"],"çalgı":["bağlama","keman","piyano","ney","davul","gitar","ud","kanun"],"gezegen":["Merkür","Venüs","Mars","Jüpiter","Satürn","Uranüs","Neptün","Dünya"],"taşıt":["otobüs","tren","uçak","gemi","bisiklet","taksi","tramvay","vapur"],"organ":["kalp","akciğer","böbrek","mide","beyin","karaciğer","dalak","bağırsak"]};
const ALFA = "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ";
const ADLAR = ["Ali","Ayşe","Can","Deniz","Elif","Fatih","Gül"];
function abl(w){ const v = [...w.toLocaleLowerCase("tr")].reverse().find(c=>"aıoueiöü".includes(c)); const back = "aıou".includes(v); const hard = "çfhkpsşt".includes(w.slice(-1).toLocaleLowerCase("tr")); return w+"'"+(hard?"t":"d")+(back?"an":"en"); }
D.zeka = {ad:"Zeka ve Mantık", ikon:"🧠", renk:"#d14d9b", modlar:[
  {id:"farkli", ad:"Hangisi Farklı?", gen:()=>{ const ks = Object.keys(KAT), a = one(ks); let b; do { b = one(ks); } while(b===a); const odd = one(KAT[b]), grp = others(KAT[a],3,[]);
    return Q("Hangisi diğerlerinden <b>farklıdır</b>?", odd, grp, `${grp.join(", ")} birer ${a}; ${odd} ise bir ${b}.`); }},
  {id:"sirala", ad:"Sıralama Mantığı", gen:lv=>{ const n = Math.min(6, 3+Math.floor(lv/2)), p = shuf(ADLAR).slice(0,n), facts = []; for(let i=0;i<n-1;i++) facts.push(`${p[i]}, ${abl(p[i+1])} daha hızlı koşar.`);
    const ask = one([["en yavaş", n-1],["en hızlı", 0]]); return Q(`${shuf(facts).join(" ")}<br><b>En ${ask[0].split(" ")[1]} kim?</b>`, p[ask[1]], p.filter((_,i)=>i!==ask[1]).slice(0,3), `Sıralama (hızlıdan yavaşa): ${p.join(" > ")}.`); }},
  {id:"takvim", ad:"Gün Hesaplama", gen:lv=>{ const G = ["Pazartesi","Salı","Çarşamba","Perşembe","Cuma","Cumartesi","Pazar"], d = R(7), k = rr(2, 10+lv*15), geri = lv>=3 && Math.random()<.4; const ans = G[((d + (geri?-k:k))%7+7)%7];
    return Q(`Bugün <b>${G[d]}</b>. ${k} gün ${geri?"önce hangi gündü":"sonra hangi gün olacak"}?`, ans, others(G,3,[ans]), `${k} gün = ${Math.floor(k/7)} hafta ${k%7} gün. ${G[d]} gününden ${k%7} gün ${geri?"geri":"ileri"}: ${ans}.`); }},
  {id:"kodlama", ad:"Şifre Çözme", gen:lv=>{ const k = rr(1, Math.min(5, lv+1)); const words = ["KALEM","OKUL","KİTAP","DENİZ","GÜNEŞ","BAHÇE","ARABA","ÇİÇEK","ORMAN","SEVGİ"]; const w = one(words);
    const enc = s => [...s].map(c=>ALFA[(ALFA.indexOf(c)+k)%ALFA.length]).join("");
    return Q(`Her harf alfabede <b>${k} sonraki</b> harfle yazılmıştır.<br><b class="big2">${enc(w)}</b><br>Gizli kelime nedir?`, w, others(words,3,[w]), `Her harfi ${k} geri sayınca: ${enc(w)} → ${w}. (Türk alfabesi: ${ALFA})`); }},
  {id:"harfdeger", ad:"Harf Değerleri", gen:()=>{ const w = one(["ADA","BAL","CAN","DAL","EL","KAR","SU","AT","GÖL","YOL","DAĞ","BİR"]); const v = [...w].map(c=>ALFA.indexOf(c)+1), s = v.reduce((a,b)=>a+b,0);
    return Q(`Türk alfabesinde A=1, B=2, C=3, Ç=4… olarak numaralandırılırsa <b>${w}</b> kelimesinin harf değerleri toplamı kaçtır?`, s, nums(s, 5, 1), `${[...w].map((c,i)=>`${c}=${v[i]}`).join(", ")} → ${s}.`); }},
  {id:"denge", ad:"Terazi Bulmacası", gen:lv=>{ const a = rr(2,6), k = rr(2,4), b = k*a, c = rr(2,3+Math.floor(lv/2)); const s1 = one(["🍎","🍐","🍋"]), s2 = one(["🍉","🎃","🥥"]);
    return Q(`⚖️ 1 ${s2} = ${k} ${s1}<br>1 ${s1} = ${a} kg ise <b>${c} ${s2}</b> kaç kg'dır?`, c*b, nums(c*b, Math.max(3,a), 1), `1 ${s2} = ${k} × ${a} = ${b} kg; ${c} tanesi ${c*b} kg.`); }},
  {id:"diziz", ad:"Sayı Örüntüleri", gen:lv=>D.matematik.modlar.find(m=>m.id==="oruntu").gen(Math.min(5,lv+1))},
]};
})();
