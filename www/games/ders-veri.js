// Ders Pratik: dersler, alıştırma türleri ve soru üreticileri.
// Her mod gen(seviye 1-5) ile bir soru üretir. Soru: {q, ans, opts, exp, vis?, audio?, type?, items?}
(function(){
const R = n => (Math.random()*n)|0, rr = (a,b) => a + R(b-a+1), one = a => a[R(a.length)];
const shuf = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=R(i+1); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const others = (pool, n, not) => shuf([...new Set(pool)].filter(x=>!not.includes(x))).slice(0,n);
function nums(ans, spread, min){ min = min==null ? 0 : min; const s = new Set([ans]), o = []; let k = 0;
  while(o.length<3 && k++<300){ const d = rr(1, Math.max(1,spread)) * (Math.random()<.5?-1:1), v = ans + d; if(v>=min && !s.has(v)){ s.add(v); o.push(v); } }
  let x = ans+1; while(o.length<3){ if(!s.has(x)){ o.push(x); s.add(x); } x++; } return o; }
const fx = v => typeof v==="number" && !Number.isInteger(v) ? String(+v.toFixed(3)).replace(".",",") : String(v);
const Q = (q, ans, wrongs, exp, extra) => Object.assign({q, ans:fx(ans), opts:shuf([...new Set([fx(ans), ...wrongs.map(fx)])]), exp}, extra||{});
const tr = s => s.toLocaleUpperCase("tr");
// İki yönlü tablo sorusu
const pairQ = (rows, qa, qb, expf) => () => { const [a,b] = one(rows);
  const okB = rows.filter(r=>r[0]===a).map(r=>r[1]), okA = rows.filter(r=>r[1]===b).map(r=>r[0]);
  return Math.random()<.5
  ? Q(qa(a), b, others(rows.map(r=>r[1]),3,okB), expf(a,b))
  : Q(qb(b), a, others(rows.map(r=>r[0]),3,okA), expf(a,b)); };

// ============ TÜRKÇE ============
const KELIMELER = ["KALEM","KİTAP","MASAL","BAHAR","DENİZ","GÜNEŞ","BULUT","ÇİÇEK","ARABA","ASLAN","BALIK","BARIŞ","BİLGİ","BÖCEK","CEVİZ","ÇADIR","ÇANTA","ÇİLEK","ÇOCUK","DALGA","DEMİR","DÜNYA","EKMEK","FENER","GÖLGE","GÜMÜŞ","GÜZEL","HAVUZ","HAYAL","IRMAK","İNSAN","KAĞIT","KARGA","KAVUN","KAZAN","KEMAN","KİRAZ","KOMŞU","KÖPEK","KUZEY","LİMON","MAKAS","MEYVE","MÜZİK","NEHİR","ORMAN","ÖRDEK","PAMUK","PERDE","RADYO","SABAH","SEPET","SEVGİ","SİMİT","SOKAK","ŞAPKA","ŞEKER","ŞEHİR","TABAK","TARLA","TAVUK","VAPUR","VATAN","YAYLA","YEMEK","YÜZÜK","ZAMAN","ÇORBA","KÖPRÜ","ARMUT","BİLET","DOLAP","KAHVE","LAMBA","SINIF","TAHTA","YATAK","ÖĞRETMEN","BİLGİSAYAR","KELEBEK","PENCERE","ANAHTAR","TELEFON","OKUL","KARDEŞ","AİLE","GÖKYÜZÜ","YILDIZ","TOPRAK","ÇAYDANLIK","SANDALYE","KÜTÜPHANE","DEFTER","SİLGİ","CETVEL","BAHÇE","KAPLUMBAĞA","ZÜRAFA","PAPATYA","ÜZÜM","PORTAKAL","DOMATES","SALATALIK","ÇİKOLATA","MERDİVEN","OTOBÜS","UÇAK","GEMİ","BİSİKLET","HASTANE","ECZANE","MÜZE","TİYATRO","SİNEMA","PAZAR","ÇARŞI","DAĞ","GÖL","ŞELALE","KUM","TAŞ","RÜZGAR","YAĞMUR","KAR","ŞİMŞEK","GÖKKUŞAĞI"];
const VOW = "AEIİOÖUÜ", KALIN = "AIOU", INCE = "EİÖÜ";
const unluler = w => [...w].filter(c=>VOW.includes(c));
const uyar = w => { const v = unluler(w); return v.every(c=>KALIN.includes(c)) || v.every(c=>INCE.includes(c)); };
const ES = [["siyah","kara"],["beyaz","ak"],["kırmızı","al"],["yaşlı","ihtiyar"],["cevap","yanıt"],["soru","sual"],["okul","mektep"],["öğrenci","talebe"],["doktor","hekim"],["yıl","sene"],["millet","ulus"],["hediye","armağan"],["misafir","konuk"],["zengin","varlıklı"],["fakir","yoksul"],["güzel","hoş"],["kalp","yürek"],["akıl","us"],["ad","isim"],["anı","hatıra"],["bilim","ilim"],["cimri","pinti"],["dost","arkadaş"],["eş","denk"],["fayda","yarar"],["gayret","çaba"],["hayal","düş"],["istek","arzu"],["kelime","sözcük"],["kuvvet","güç"],["neden","sebep"],["örnek","misal"],["sınav","imtihan"],["şehir","kent"],["tecrübe","deneyim"],["ülke","yurt"],["vakit","zaman"],["yanlış","hata"],["baba","ata"],["ayrıntı","detay"],["birey","fert"],["çağ","devir"],["devamlı","sürekli"],["ebedi","sonsuz"],["hızlı","süratli"],["mesele","sorun"],["nitelik","vasıf"]];
const ZIT = [["büyük","küçük"],["uzun","kısa"],["sıcak","soğuk"],["iyi","kötü"],["açık","kapalı"],["yeni","eski"],["genç","yaşlı"],["hızlı","yavaş"],["zengin","fakir"],["güzel","çirkin"],["kolay","zor"],["ağır","hafif"],["dolu","boş"],["gece","gündüz"],["yukarı","aşağı"],["ön","arka"],["sağ","sol"],["ileri","geri"],["sevinç","üzüntü"],["doğru","yanlış"],["savaş","barış"],["kalın","ince"],["geniş","dar"],["derin","sığ"],["tatlı","acı"],["erken","geç"],["az","çok"],["var","yok"],["alçak","yüksek"],["korkak","cesur"],["çalışkan","tembel"],["temiz","kirli"],["ıslak","kuru"],["sert","yumuşak"],["aydınlık","karanlık"],["giriş","çıkış"],["alış","satış"],["kazanmak","kaybetmek"],["gelmek","gitmek"],["almak","vermek"],["açmak","kapamak"],["gülmek","ağlamak"],["başlamak","bitirmek"],["hatırlamak","unutmak"],["dost","düşman"],["kuzey","güney"],["doğu","batı"],["ölü","diri"],["olumlu","olumsuz"],["ucuz","pahalı"]];
const YAZIM = [["herkes","herkez"],["yanlış","yalnış"],["yalnız","yanlız"],["şoför","şöför"],["orijinal","orjinal"],["eşofman","eşortman"],["tıraş","traş"],["kılavuz","klavuz"],["sürpriz","süpriz"],["makine","makina"],["antrenman","antreman"],["pantolon","pantalon"],["laboratuvar","labaratuvar"],["sandviç","sandoviç"],["tren","tiren"],["her şey","herşey"],["bir şey","birşey"],["hiçbir","hiç bir"],["birçok","bir çok"],["pek çok","pekçok"],["yüzyıl","yüz yıl"],["art arda","ardarda"],["yalnızca","yanlızca"],["egzoz","egzos"],["kahvaltı","kahfaltı"],["kirpi","kirbi"],["meyve","meyva"],["yoğurt","yourt"],["bilgisayar","bilgisayr"],["sağlıklı","sağlıkı"],["çünkü","çünki"],["acaba","acep"],["süpermarket","sübermarket"],["kompozisyon","komposizyon"],["entelektüel","entellektüel"],["mütevazı","mütevazi"],["ağabey","abiy"],["eczane","ezcane"]];
const DEYIM = [["Göz kulak olmak","Korumak, gözetmek"],["Etekleri zil çalmak","Çok sevinmek"],["Kulak asmamak","Önem vermemek, dinlememek"],["Burnu havada olmak","Kibirli olmak"],["Pire için yorgan yakmak","Küçük bir zarar yüzünden büyük zarara girmek"],["Kılı kırk yarmak","Çok titiz davranmak"],["Ağzı kulaklarına varmak","Çok sevinmek, gülümsemek"],["Taş kesilmek","Şaşırıp kalakalmak"],["Dilini yutmak","Şaşkınlıktan konuşamamak"],["Küplere binmek","Çok öfkelenmek"],["Gözden düşmek","Değerini, itibarını yitirmek"],["Havadan sudan konuşmak","Önemsiz konular üzerine sohbet etmek"],["Ayağını denk almak","Dikkatli davranmak"],["İpe un sermek","Bahaneler bularak işi savsaklamak"],["Kulağına küpe olmak","Bir olaydan ders almak"],["Eli açık olmak","Cömert olmak"],["Gözü tok olmak","Kanaatkâr olmak, aç gözlü olmamak"],["Tepesi atmak","Birden sinirlenmek"],["Suyuna gitmek","Kızdırmamak için onaylıyormuş gibi davranmak"],["Yüreği ağzına gelmek","Çok korkmak"],["Dil dökmek","İkna etmek için tatlı sözler söylemek"],["Pabucu dama atılmak","Gözden düşüp değerini kaybetmek"],["Çivisi çıkmak","Düzeni bozulmak"],["Bir taşla iki kuş vurmak","Tek işle iki kazanç sağlamak"],["Gönül koymak","Darılmak, kırılmak"]];
function harfKaristir(lv){
  const pool = KELIMELER.filter(w=>{ const n=[...w].length; return lv<=2 ? n<=5 : lv<=4 ? n>=5&&n<=7 : n>=7; });
  const w = one(pool.length?pool:KELIMELER); let s; do { s = shuf([...w]).join(""); } while(s===w && w.length>2);
  return Q(`Harfleri düzenleyerek anlamlı kelimeyi bul:<br><b class="big2">${[...s].join(" ")}</b>`, w, others(KELIMELER.filter(x=>[...x].length===[...w].length),3,[w]).concat(others(KELIMELER,3,[w])).slice(0,3), `Doğru kelime: ${w}.`);
}
function heceSay(){ const w = one(KELIMELER), n = unluler(w).length; return Q(`<b class="big2">${w}</b> kelimesi kaç hecelidir?`, n, nums(n,2,1), `Türkçede her hecede bir ünlü bulunur. ${w} kelimesindeki ünlüler: ${unluler(w).join(", ")} → ${n} hece.`); }
function unluUyumu(){
  const iyi = KELIMELER.filter(w=>uyar(w)&&unluler(w).length>1), kotu = KELIMELER.filter(w=>!uyar(w)&&unluler(w).length>1);
  const ask = Math.random()<.5;
  if(ask){ const a = one(iyi); return Q("Hangi kelime <b>büyük ünlü uyumuna</b> uyar?", a, others(kotu,3,[]), `Büyük ünlü uyumu: kelimedeki ünlülerin hepsi kalın (a, ı, o, u) ya da hepsi ince (e, i, ö, ü) olmalıdır. ${a}: ${unluler(a).join(", ")}.`); }
  const b = one(kotu); return Q("Hangi kelime <b>büyük ünlü uyumuna uymaz</b>?", b, others(iyi,3,[]), `${b} kelimesinde hem kalın hem ince ünlü var: ${unluler(b).join(", ")}.`);
}
function alfabe(){ const ws = others(KELIMELER,4,[]); const s = ws.slice().sort((a,b)=>a.localeCompare(b,"tr")); return Q("Alfabetik sıralamada <b>en önce</b> gelen kelime hangisidir?", s[0], s.slice(1), `Sıralama: ${s.join(" → ")}.`); }
function atasozuTamamla(){
  const D = (window.CARK_IFADELER||{})["ATASÖZÜ"]||[]; if(!D.length) return alfabe();
  const p = one(D).split(" "), last = p.pop(), lasts = D.map(x=>x.split(" ").pop());
  return Q(`Atasözünü tamamla:<br><b>"${p.join(" ").toLocaleLowerCase("tr")} ..."</b>`, last.toLocaleLowerCase("tr"), others(lasts,3,[last]).map(x=>x.toLocaleLowerCase("tr")), `Atasözü: "${(p.join(" ")+" "+last).toLocaleLowerCase("tr")}".`);
}

// ============ MATEMATİK ============
function dortIslem(lv){
  const m = [10,25,60,150,1000][lv-1], op = one(lv<2?["+","−"]:["+","−","×","÷"]);
  let a,b,r;
  if(op==="+"){ a=rr(1,m); b=rr(1,m); r=a+b; } else if(op==="−"){ a=rr(2,m); b=rr(1,a); r=a-b; }
  else if(op==="×"){ a=rr(2,[5,9,12,15,25][lv-1]); b=rr(2,[5,9,12,20,40][lv-1]); r=a*b; } else { b=rr(2,[5,9,12,15,20][lv-1]); r=rr(2,[5,10,12,20,50][lv-1]); a=b*r; }
  return Q(`<b class="big2">${a} ${op} ${b} = ?</b>`, r, nums(r, Math.max(3,(r*0.15)|0)), `${a} ${op} ${b} = ${r}`);
}
function kesir(lv){
  const t = R(3);
  if(t===0){ const d = rr(3, 6+lv*2), a = rr(1,d-1), b = rr(1,d-1); const s = a+b; return Q(`<b class="big2">${a}/${d} + ${b}/${d} = ?</b>`, `${s}/${d}`, [`${s}/${d*2}`,`${a*b}/${d}`,`${Math.abs(a-b)||1}/${d}`].filter(x=>x!==`${s}/${d}`).concat([`${s+1}/${d}`]).slice(0,3), `Paydalar eşitse paylar toplanır: ${a}+${b} = ${s}, sonuç ${s}/${d}.`); }
  if(t===1){ const k = rr(2,5), a = rr(1,6), b = a + rr(1,6); const g = (x,y)=>y?g(y,x%y):x; const gg = g(a,b); const sa=a/gg, sb=b/gg; return Q(`<b class="big2">${a*k}/${b*k}</b> kesrinin en sade hâli nedir?`, `${sa}/${sb}`, [`${a*k/k+1}/${b}`, `${sa}/${sb+1}`, `${sa+1}/${sb}`].filter(x=>x!==`${sa}/${sb}`).slice(0,3), `Pay ve payda ${k*gg} ile sadeleşir: ${sa}/${sb}.`); }
  const a = rr(1,8), b = rr(a+1,12), c = rr(1,8), d = rr(c+1,12); if(a*d===c*b) return kesir(lv);
  const big = a*d > c*b ? `${a}/${b}` : `${c}/${d}`;
  return Q(`Hangisi daha büyüktür?`, big, [big===`${a}/${b}`?`${c}/${d}`:`${a}/${b}`, "Eşittir"], `İçler-dışlar çarpımı: ${a}×${d} = ${a*d}, ${c}×${b} = ${c*b}. Büyük olan ${big}.`);
}
function yuzde(lv){ const p = one([10,20,25,50,75,5,15,30,40,60]), n = rr(1, 5*lv)*20; const r = n*p/100; return Q(`<b class="big2">${n}</b> sayısının <b>%${p}</b>'i kaçtır?`, r, nums(r, Math.max(3,(r*0.25)|0)), `${n} × ${p} / 100 = ${r}`); }
function denklem(lv){ const x = rr(-3*(lv>3), 6+lv*3)||2, a = rr(2, 2+lv), b = rr(1, 5*lv); const c = a*x+b; return Q(`<b class="big2">${a}x + ${b} = ${c}</b><br>x kaçtır?`, x, nums(x,4,-20), `${a}x = ${c} − ${b} = ${a*x}, x = ${x}`); }
function uslu(lv){ if(Math.random()<.5){ const b = rr(2, 3+lv), n = rr(2, Math.min(5, 1+lv)); const r = b**n; return Q(`<b class="big2">${b}<sup>${n}</sup> = ?</b>`, r, nums(r, Math.max(4,(r*.2)|0)), `${b} sayısı ${n} kez çarpılır: ${r}.`); }
  const k = rr(2, 6+lv*3); return Q(`<b class="big2">√${k*k} = ?</b>`, k, nums(k,3,1), `${k} × ${k} = ${k*k}`); }
function geometri(lv){
  const t = R(5);
  if(t===0){ const a = rr(2,5+lv*3), b = rr(2,5+lv*3); return Q(`Kenarları ${a} cm ve ${b} cm olan dikdörtgenin <b>alanı</b> kaç cm²'dir?`, a*b, nums(a*b,8,1), `Alan = uzun kenar × kısa kenar = ${a}×${b} = ${a*b}`); }
  if(t===1){ const a = rr(2,5+lv*3), b = rr(2,5+lv*3); return Q(`Kenarları ${a} cm ve ${b} cm olan dikdörtgenin <b>çevresi</b> kaç cm'dir?`, 2*(a+b), nums(2*(a+b),6,1), `Çevre = 2 × (${a}+${b}) = ${2*(a+b)}`); }
  if(t===2){ const a = rr(30,90), b = rr(20, 150-a); return Q(`Bir üçgenin iki açısı ${a}° ve ${b}°'dir. Üçüncü açı kaç derecedir?`, 180-a-b, nums(180-a-b,10,1), `Üçgenin iç açıları toplamı 180°: 180 − ${a} − ${b} = ${180-a-b}°`); }
  if(t===3){ const r = rr(1,4+lv); return Q(`Yarıçapı ${r} cm olan dairenin alanı kaç cm²'dir? (π = 3 alınız)`, 3*r*r, nums(3*r*r,6,1), `Alan = π·r² = 3 × ${r}² = ${3*r*r}`); }
  const a = rr(2,6+lv*2); return Q(`Bir kenarı ${a} cm olan karenin alanı kaç cm²'dir?`, a*a, nums(a*a,6,1), `Alan = ${a} × ${a} = ${a*a}`);
}
function birim(){ const t = one([["m","cm",100],["km","m",1000],["kg","g",1000],["L","mL",1000],["saat","dakika",60],["dakika","saniye",60],["gün","saat",24],["ton","kg",1000]]); const n = rr(2,12);
  return Q(`<b class="big2">${n} ${t[0]}</b> kaç ${t[1]} eder?`, n*t[2], [n*t[2]/10, n*t[2]*10, n*t[2]+t[2]].map(x=>Math.round(x)), `1 ${t[0]} = ${t[2]} ${t[1]}, ${n} × ${t[2]} = ${n*t[2]}`); }
function bolunebilme(lv){ const d = one([2,3,4,5,6,9,10]); let ok; do { ok = rr(10, 100*lv)*1; } while(ok%d); ok = ok; const bad = []; while(bad.length<3){ const v = rr(10,100*lv); if(v%d && !bad.includes(v)) bad.push(v); }
  return Q(`Hangisi <b>${d}</b> ile tam bölünür?`, ok, bad, `${ok} ÷ ${d} = ${ok/d}, kalan 0.`); }
function asal(lv){ const P = []; for(let n=2;n<30+lv*30;n++){ let p=true; for(let k=2;k*k<=n;k++) if(n%k===0){p=false;break;} if(p) P.push(n); }
  const a = one(P.filter(x=>x>3)); const bad = []; while(bad.length<3){ const v = rr(4, 30+lv*30); if(!P.includes(v) && !bad.includes(v)) bad.push(v); }
  return Q("Hangisi <b>asal</b> sayıdır?", a, bad, `${a} yalnızca 1'e ve kendisine bölünür. Diğerleri çarpanlarına ayrılabilir.`); }
function ebob(lv){ const g = (a,b)=>b?g(b,a%b):a; const k = rr(2,4+lv), a = k*rr(1,6), b = k*rr(1,6); if(a===b) return ebob(lv); const G = g(a,b), L = a*b/G;
  return Math.random()<.5 ? Q(`${a} ve ${b} sayılarının <b>EBOB</b>'u kaçtır?`, G, nums(G,3,1), `${a} ile ${b}'yi bölen en büyük sayı ${G}.`) : Q(`${a} ve ${b} sayılarının <b>EKOK</b>'u kaçtır?`, L, nums(L,Math.max(4,L/4|0),1), `EKOK = ${a}×${b}/EBOB = ${a*b}/${G} = ${L}`); }
function oruntu(lv){ const t = R(Math.min(4, 1+lv)); let s=[], e;
  if(t===0){ const a=rr(1,20), d=rr(2,5+lv); for(let i=0;i<5;i++) s.push(a+i*d); e=`Her adımda +${d}.`; }
  else if(t===1){ const a=rr(1,4), r=rr(2,3); for(let i=0;i<5;i++) s.push(a*r**i); e=`Her adımda ×${r}.`; }
  else if(t===2){ const o=rr(1,5); for(let i=0;i<5;i++) s.push((i+o)**2); e=`Ardışık sayıların kareleri.`; }
  else { const a=rr(1,8); for(let i=0;i<5;i++) s.push(a+i*(i+1)/2); e=`Artış her adımda 1 büyüyor (+1, +2, +3…).`; }
  const ans = s.pop(); return Q(`Örüntüde sıradaki sayı nedir?<br><b class="big2">${s.join(", ")}, ?</b>`, ans, nums(ans, Math.max(3,(ans*.15)|0)), e); }
function carpim(lv){ const a = rr(2, lv<3?9:12), b = rr(2, lv<3?9:12); return Q(`<b class="big2">${a} × ${b} = ?</b>`, a*b, nums(a*b, 6, 1), `${a} × ${b} = ${a*b}`); }

// ============ FEN ============
const ORGAN = [["Kalp","Dolaşım sistemi"],["Atardamar","Dolaşım sistemi"],["Akciğer","Solunum sistemi"],["Soluk borusu","Solunum sistemi"],["Mide","Sindirim sistemi"],["İnce bağırsak","Sindirim sistemi"],["Karaciğer","Sindirim sistemi"],["Böbrek","Boşaltım sistemi"],["İdrar kesesi","Boşaltım sistemi"],["Beyin","Sinir sistemi"],["Omurilik","Sinir sistemi"],["Kas","Hareket sistemi"],["İskelet","Hareket sistemi"],["Göz","Duyu organları"],["Kulak","Duyu organları"],["Deri","Duyu organları"]];
const HAYVAN = [["Yunus","Memeli"],["Balina","Memeli"],["Yarasa","Memeli"],["Kedi","Memeli"],["At","Memeli"],["Fil","Memeli"],["Kanguru","Memeli"],["Penguen","Kuş"],["Devekuşu","Kuş"],["Kartal","Kuş"],["Baykuş","Kuş"],["Tavuk","Kuş"],["Yılan","Sürüngen"],["Timsah","Sürüngen"],["Kertenkele","Sürüngen"],["Kaplumbağa","Sürüngen"],["Kurbağa","İki yaşamlı (amfibi)"],["Semender","İki yaşamlı (amfibi)"],["Köpekbalığı","Balık"],["Hamsi","Balık"],["Alabalık","Balık"],["Somon","Balık"],["Arı","Böcek"],["Karınca","Böcek"],["Kelebek","Böcek"],["Uğur böceği","Böcek"]];
const GEZ = ["Merkür","Venüs","Dünya","Mars","Jüpiter","Satürn","Uranüs","Neptün"];
const HAL = [["Katı","Sıvı","Erime"],["Sıvı","Katı","Donma"],["Sıvı","Gaz","Buharlaşma"],["Gaz","Sıvı","Yoğuşma"],["Katı","Gaz","Süblimleşme"],["Gaz","Katı","Kırağılaşma"]];
const BESIN = [["Ekmek","Karbonhidrat"],["Pirinç","Karbonhidrat"],["Makarna","Karbonhidrat"],["Patates","Karbonhidrat"],["Et","Protein"],["Yumurta","Protein"],["Balık","Protein"],["Tavuk","Protein"],["Tereyağı","Yağ"],["Zeytinyağı","Yağ"],["Portakal","Vitamin"],["Limon","Vitamin"],["Havuç","Vitamin"],["Ispanak","Vitamin"]];
const FUNIT = [["Kuvvet","Newton"],["Enerji","Joule"],["Güç","Watt"],["Basınç","Pascal"],["Elektrik akımı","Amper"],["Gerilim","Volt"],["Direnç","Ohm"],["Sıcaklık (SI)","Kelvin"],["Kütle","Kilogram"],["Uzunluk","Metre"],["Zaman","Saniye"],["Frekans","Hertz"]];
const ENERJI = [["Güneş paneli","Güneş enerjisi"],["Rüzgar türbini","Rüzgar enerjisi"],["Baraj","Su (hidroelektrik) enerjisi"],["Jeotermal santral","Yer altı ısısı"],["Kömür santrali","Fosil yakıt"]];
function gezegen(){ const t = R(3);
  if(t===0){ const i = R(8); return Q(`Güneş'e yakınlık sırasına göre <b>${i+1}.</b> gezegen hangisidir?`, GEZ[i], others(GEZ,3,[GEZ[i]]), `Sıralama: ${GEZ.join(", ")}.`); }
  if(t===1){ const i = R(8); return Q(`<b>${GEZ[i]}</b>, Güneş'e uzaklık sırasına göre kaçıncı gezegendir?`, i+1, nums(i+1,3,1).filter(x=>x<=8).concat([9,10]).slice(0,3), `Sıralama: ${GEZ.join(", ")}.`); }
  const f = one([["En büyük gezegen","Jüpiter"],["Güneş'e en yakın gezegen","Merkür"],["Kızıl gezegen","Mars"],["Belirgin halkalarıyla bilinen gezegen","Satürn"],["Üzerinde yaşadığımız gezegen","Dünya"],["Güneş'e en uzak gezegen","Neptün"],["En sıcak gezegen","Venüs"]]);
  return Q(`${f[0]} hangisidir?`, f[1], others(GEZ,3,[f[1]]), `${f[0]}: ${f[1]}.`);
}
function hal(){ const [a,b,c] = one(HAL); return Math.random()<.5 ? Q(`Maddenin <b>${a.toLocaleLowerCase("tr")}</b> hâlden <b>${b.toLocaleLowerCase("tr")}</b> hâle geçmesine ne denir?`, c, others(HAL.map(x=>x[2]),3,[c]), `${a} → ${b}: ${c}.`) : Q(`<b>${c}</b> olayında madde hangi hâlden hangi hâle geçer?`, `${a} → ${b}`, others(HAL.map(x=>`${x[0]} → ${x[1]}`),3,[`${a} → ${b}`]), `${c}: ${a} → ${b}.`); }
function hiz(lv){ const v = rr(2, 10*lv)*5, t = rr(1, 2+lv); return Q(`Saatte ${v} km hızla giden bir araç <b>${t} saatte</b> kaç km yol alır?`, v*t, nums(v*t, Math.max(5,v/2|0), 1), `Yol = hız × zaman = ${v} × ${t} = ${v*t} km`); }

// ============ SOSYAL ============
const BOLGE = {"Marmara":["İstanbul","Edirne","Kırklareli","Tekirdağ","Çanakkale","Balıkesir","Bursa","Bilecik","Yalova","Kocaeli","Sakarya"],
"Ege":["İzmir","Manisa","Aydın","Muğla","Denizli","Uşak","Kütahya","Afyonkarahisar"],
"Akdeniz":["Antalya","Mersin","Adana","Hatay","Osmaniye","Kahramanmaraş","Isparta","Burdur"],
"İç Anadolu":["Ankara","Konya","Karaman","Aksaray","Niğde","Nevşehir","Kırşehir","Kırıkkale","Kayseri","Sivas","Yozgat","Çankırı","Eskişehir"],
"Karadeniz":["Zonguldak","Bartın","Karabük","Kastamonu","Sinop","Samsun","Ordu","Giresun","Trabzon","Rize","Artvin","Gümüşhane","Bayburt","Amasya","Tokat","Çorum","Bolu","Düzce"],
"Doğu Anadolu":["Malatya","Elazığ","Tunceli","Bingöl","Muş","Bitlis","Van","Hakkâri","Ağrı","Iğdır","Kars","Ardahan","Erzurum","Erzincan"],
"Güneydoğu Anadolu":["Gaziantep","Kilis","Adıyaman","Şanlıurfa","Diyarbakır","Mardin","Batman","Siirt","Şırnak"]};
const KOMSU = ["Yunanistan","Bulgaristan","Gürcistan","Ermenistan","Azerbaycan (Nahçıvan)","İran","Irak","Suriye"];
const KOMSU_DEGIL = ["Mısır","Lübnan","Ürdün","Romanya","Ukrayna","Suudi Arabistan","Kazakistan","Türkmenistan","İtalya","Rusya"];
const GUN = [["23 Nisan","Ulusal Egemenlik ve Çocuk Bayramı"],["19 Mayıs","Atatürk'ü Anma, Gençlik ve Spor Bayramı"],["30 Ağustos","Zafer Bayramı"],["29 Ekim","Cumhuriyet Bayramı"],["15 Temmuz","Demokrasi ve Millî Birlik Günü"],["10 Kasım","Atatürk'ü Anma Günü"],["18 Mart","Çanakkale Zaferi ve Şehitleri Anma Günü"],["24 Kasım","Öğretmenler Günü"],["12 Mart","İstiklal Marşı'nın Kabulü"]];
const VATAN = [["TBMM'de kaç milletvekili bulunur?","600",["550","450","500"],"2017 anayasa değişikliğiyle milletvekili sayısı 600'e çıkarılmıştır."],["Türkiye'de seçmen olabilmek için en az kaç yaşında olmak gerekir?","18",["21","16","25"],"18 yaşını dolduran her Türk vatandaşı seçme hakkına sahiptir."],["Kanun yapma yetkisi (yasama) kime aittir?","TBMM",["Cumhurbaşkanı","Anayasa Mahkemesi","Bakanlar"],"Yasama yetkisi Türk Milleti adına TBMM'nindir."],["Yargı yetkisini kim kullanır?","Bağımsız mahkemeler",["TBMM","Valilikler","Belediyeler"],"Yargı yetkisi Türk Milleti adına bağımsız mahkemelerce kullanılır."],["Cumhurbaşkanı seçimi kaç yılda bir yapılır?","5",["4","7","6"],"Cumhurbaşkanının görev süresi 5 yıldır."],["İstiklal Marşı'nın bestecisi kimdir?","Osman Zeki Üngör",["Mehmet Akif Ersoy","Itri","Ahmet Adnan Saygun"],"Şiir Mehmet Akif Ersoy'a, beste Osman Zeki Üngör'e aittir."],["Bir ilin en büyük mülki amiri kimdir?","Vali",["Belediye başkanı","Kaymakam","Muhtar"],"İlde vali, ilçede kaymakam en büyük mülki amirdir."],["Köy ve mahallenin seçilmiş yöneticisi kimdir?","Muhtar",["Kaymakam","Vali","Belediye başkanı"],"Muhtar, köy ya da mahalle halkı tarafından seçilir."],["Hangisi bir ekonomik faaliyet değildir?","Uyku",["Tarım","Sanayi","Ticaret"],"Ekonomik faaliyetler: tarım, hayvancılık, sanayi, ticaret, hizmet, madencilik vb."],["Bugünkü Anayasa hangi yılda kabul edilmiştir?","1982",["1924","1961","1921"],"Yürürlükteki Anayasa 1982'de halkoylamasıyla kabul edilmiştir."]];
function ilBolge(){ const b = one(Object.keys(BOLGE)), il = one(BOLGE[b]);
  return Math.random()<.6 ? Q(`<b>${il}</b> hangi coğrafi bölgemizdedir?`, b, others(Object.keys(BOLGE),3,[b]), `${il}, ${b} Bölgesi'ndedir.`)
   : Q(`Hangisi <b>${b}</b> Bölgesi'nde yer alır?`, il, Object.keys(BOLGE).filter(x=>x!==b).map(x=>one(BOLGE[x])).slice(0,3), `${il}, ${b} Bölgesi'ndedir.`); }
function komsu(){ return Math.random()<.5 ? Q("Hangisi Türkiye'nin <b>komşusudur</b>?", one(KOMSU), others(KOMSU_DEGIL,3,[]), `Türkiye'nin kara komşuları: ${KOMSU.join(", ")}.`) : Q("Hangisi Türkiye'nin <b>komşusu değildir</b>?", one(KOMSU_DEGIL), others(KOMSU,3,[]), `Türkiye'nin kara komşuları: ${KOMSU.join(", ")}.`); }
function olcek(lv){ const o = one([10000,50000,100000,200000,500000,1000000]), cm = rr(1,6+lv); const km = +(cm*o/100000).toFixed(3); return Q(`Ölçeği <b>1/${o.toLocaleString("tr-TR")}</b> olan haritada ${cm} cm, gerçekte kaç km'dir?`, km, [km*10, km/10, km+cm].map(x=>+x.toFixed(2)).filter(x=>x!==km), `1 cm = ${o.toLocaleString("tr-TR")} cm = ${fx(o/100000)} km. ${cm} × ${fx(o/100000)} = ${fx(km)} km`); }
function vatandas(){ const v = one(VATAN); return Q(v[0], v[1], v[2], v[3]); }

// ============ TARİH ============
const OLAY = [[610,"İlk vahyin gelmesi"],[622,"Hicret"],[751,"Talas Savaşı"],[1040,"Dandanakan Savaşı"],[1071,"Malazgirt Meydan Muharebesi"],[1176,"Miryokefalon Savaşı"],[1243,"Kösedağ Savaşı"],[1299,"Osmanlı Beyliği'nin kuruluşu"],[1402,"Ankara Savaşı"],[1453,"İstanbul'un fethi"],[1514,"Çaldıran Savaşı"],[1517,"Mısır'ın fethi ve halifeliğin Osmanlı'ya geçmesi"],[1526,"Mohaç Meydan Muharebesi"],[1538,"Preveze Deniz Savaşı"],[1683,"II. Viyana Kuşatması"],[1699,"Karlofça Antlaşması"],[1718,"Lale Devri'nin başlangıcı"],[1774,"Küçük Kaynarca Antlaşması"],[1826,"Yeniçeri Ocağı'nın kaldırılması"],[1839,"Tanzimat Fermanı"],[1876,"I. Meşrutiyet"],[1908,"II. Meşrutiyet"],[1915,"Çanakkale Deniz Zaferi"],[1918,"Mondros Ateşkes Antlaşması"],[1919,"Mustafa Kemal'in Samsun'a çıkışı"],[1920,"TBMM'nin açılışı"],[1921,"Sakarya Meydan Muharebesi"],[1922,"Büyük Taarruz ve Başkomutanlık Meydan Muharebesi"],[1923,"Cumhuriyet'in ilanı"],[1924,"Halifeliğin kaldırılması"],[1928,"Harf İnkılabı"],[1934,"Soyadı Kanunu"],[1938,"Atatürk'ün vefatı"],[1952,"Türkiye'nin NATO'ya girişi"]];
function hangisiOnce(){ const [a,b] = others(OLAY,2,[]); const first = a[0]<b[0] ? a : b; return Q(`Hangisi <b>daha önce</b> gerçekleşmiştir?`, first[1], [first===a?b[1]:a[1]], `${a[1]}: ${a[0]} · ${b[1]}: ${b[0]}`); }
function olayYili(lv){ const o = one(OLAY); return Q(`<b>${o[1]}</b> hangi yılda gerçekleşmiştir?`, o[0], nums(o[0], [30,20,10,6,3][lv-1], 500), `${o[1]}: ${o[0]}`); }
function yuzyil(){ const y = rr(500, 2025); const c = Math.ceil(y/100); return Q(`<b>${y}</b> yılı kaçıncı yüzyıldadır?`, `${c}. yüzyıl`, nums(c,2,5).map(x=>x+". yüzyıl"), `${y} yılı ${(c-1)*100+1} ile ${c*100} arasındadır: ${c}. yüzyıl.`); }
function kronoloji(){ const items = others(OLAY,4,[]); const sorted = items.slice().sort((a,b)=>a[0]-b[0]);
  return {type:"order", q:"Olayları <b>eskiden yeniye</b> doğru sıraya koy (dokunarak sırayla seç):", items:shuf(items.map(x=>x[1])), order:sorted.map(x=>x[1]), ans:sorted.map(x=>x[1]).join(" → "), exp:sorted.map(x=>`${x[0]}: ${x[1]}`).join("<br>")}; }

// ============ MÜZİK ============
const NOTA = [["Do","C4",-2,261.63],["Re","D4",-1,293.66],["Mi","E4",0,329.63],["Fa","F4",1,349.23],["Sol","G4",2,392.00],["La","A4",3,440.00],["Si","B4",4,493.88],["Do","C5",5,523.25],["Re","D5",6,587.33],["Mi","E5",7,659.25],["Fa","F5",8,698.46],["Sol","G5",9,783.99]];
function porte(step){
  const W = 260, top = 30, gap = 14, y = top + 4*gap - step*gap/2;
  let s = `<svg viewBox="0 0 ${W} 120" class="staff">`;
  for(let i=0;i<5;i++) s += `<line x1="10" x2="${W-10}" y1="${top+i*gap}" y2="${top+i*gap}" stroke="#1b2140" stroke-width="1.6"/>`;
  s += `<text x="12" y="${top-8}" font-size="11" font-weight="700" fill="#6a7099" font-family="system-ui">Sol anahtarı</text>`;
  if(step<=-2) s += `<line x1="${150-16}" x2="${150+16}" y1="${top+5*gap}" y2="${top+5*gap}" stroke="#1b2140" stroke-width="1.6"/>`;
  if(step>=10) s += `<line x1="${150-16}" x2="${150+16}" y1="${top-gap}" y2="${top-gap}" stroke="#1b2140" stroke-width="1.6"/>`;
  s += `<ellipse cx="150" cy="${y}" rx="9" ry="6.5" fill="#1b2140" transform="rotate(-20 150 ${y})"/>`;
  s += `<line x1="${step>=4?141.5:158.5}" x2="${step>=4?141.5:158.5}" y1="${y}" y2="${step>=4?y+40:y-40}" stroke="#1b2140" stroke-width="2"/>`;
  return s + `</svg>`;
}
function notaOku(lv){ const pool = NOTA.slice(lv<=2?2:0, lv<=2?9:12); const n = one(pool);
  return Q("Porteteki nota hangisidir?", n[0], others(["Do","Re","Mi","Fa","Sol","La","Si"],3,[n[0]]), `Sol anahtarında en alt çizgi Mi'dir; yukarı doğru Fa, Sol, La, Si, Do... diye gider. Bu nota: ${n[0]} (${n[1]}).`, {vis:porte(n[2]), audio:[[n[3],0.6]]}); }
function kulakTiz(lv){ const gapS = [6,4,3,2,1][lv-1]; const i = R(NOTA.length-gapS), a = NOTA[i], b = NOTA[i+gapS]; const firstHigh = Math.random()<.5; const seq = firstHigh ? [b,a] : [a,b];
  return Q("🎧 Dinle: Hangi ses daha <b>tiz (ince)</b>?", firstHigh?"Birinci ses":"İkinci ses", [firstHigh?"İkinci ses":"Birinci ses"], `Birinci: ${seq[0][0]}, ikinci: ${seq[1][0]}. Frekansı yüksek olan ses daha tizdir.`, {audio:[[seq[0][3],0.6],[0,0.25],[seq[1][3],0.6]], vis:'<div class="listen">🔊</div>'}); }
const SURE = [["Birlik nota",4],["İkilik nota",2],["Dörtlük nota",1],["Sekizlik nota",0.5],["Onaltılık nota",0.25]];
function notaSure(){ if(Math.random()<.5){ const s = one(SURE); return Q(`4/4'lük ölçüde <b>${s[0]}</b> kaç vuruş sürer?`, s[1], others(SURE.map(x=>x[1]),3,[s[1]]), `${SURE.map(x=>`${x[0]}: ${x[1]}`).join(", ")} vuruş.`); }
  const a = one(SURE.slice(0,4)), b = one(SURE.slice(1,4)), k = rr(1,3); const t = a[1] + b[1]*k; return Q(`1 <b>${a[0].toLocaleLowerCase("tr")}</b> + ${k} <b>${b[0].toLocaleLowerCase("tr")}</b> toplam kaç vuruştur?`, t, nums(t*2,2,1).map(x=>x/2), `${fx(a[1])} + ${k}×${fx(b[1])} = ${fx(t)} vuruş`); }
const CALGI = [["Bağlama","Telli (mızraplı)"],["Ud","Telli (mızraplı)"],["Gitar","Telli (mızraplı)"],["Kanun","Telli (mızraplı)"],["Keman","Yaylı"],["Viyolonsel (çello)","Yaylı"],["Kemençe","Yaylı"],["Ney","Üflemeli"],["Kaval","Üflemeli"],["Zurna","Üflemeli"],["Klarnet","Üflemeli"],["Flüt","Üflemeli"],["Trompet","Üflemeli"],["Davul","Vurmalı"],["Darbuka","Vurmalı"],["Bendir","Vurmalı"],["Zil","Vurmalı"],["Piyano","Tuşlu"],["Org","Tuşlu"],["Akordeon","Tuşlu"]];
const BESTE = [["İstiklal Marşı'nın bestecisi","Osman Zeki Üngör"],["'Yunus Emre Oratoryosu'nun bestecisi","Ahmed Adnan Saygun"],["'Dört Mevsim' konçertolarının bestecisi","Antonio Vivaldi"],["'9. Senfoni'si (Neşeye Övgü) ile ünlü besteci","Ludwig van Beethoven"],["'Türk Marşı' (Rondo alla Turca) bestecisi","Wolfgang Amadeus Mozart"],["Piyano eserleriyle ünlü Polonyalı besteci","Frédéric Chopin"],["Barok dönemin büyük orgcusu ve bestecisi","Johann Sebastian Bach"],["Klasik Türk müziğinin 'Tekbir' ve 'Salat-ı Ümmiye' bestecisi","Buhurizade Mustafa Itri"],["'Uzun İnce Bir Yoldayım' türküsünün sahibi halk ozanı","Âşık Veysel"],["Klasik Türk müziğinde 'Hammamizade' lakaplı ünlü besteci","İsmail Dede Efendi"]];
const TB = ["Ahmed Adnan Saygun","Cemal Reşit Rey","Ulvi Cemal Erkin","Hasan Ferit Alnar","Necil Kazım Akses"];
function melodiOyunu(){ return {type:"melodi"}; }

// ============ RESİM ============
const RENK = {"Kırmızı":"#e53935","Sarı":"#fdd835","Mavi":"#1e88e5","Turuncu":"#fb8c00","Yeşil":"#43a047","Mor":"#8e24aa","Beyaz":"#ffffff","Siyah":"#111111","Gri":"#9e9e9e","Pembe":"#f48fb1","Kahverengi":"#795548","Lacivert":"#1a237e","Turkuaz":"#1de9b6","Bordo":"#7b1f2b"};
const KARISIM = [["Kırmızı","Sarı","Turuncu"],["Sarı","Mavi","Yeşil"],["Mavi","Kırmızı","Mor"],["Kırmızı","Beyaz","Pembe"],["Siyah","Beyaz","Gri"]];
const ZITR = [["Kırmızı","Yeşil"],["Mavi","Turuncu"],["Sarı","Mor"]];
const sw = c => `<span class="sw" style="background:${RENK[c]}"></span>`;
function renkKarisim(){ const [a,b,c] = one(KARISIM); return Q(`${sw(a)} <b>${a}</b> + ${sw(b)} <b>${b}</b> karışırsa hangi renk oluşur?`, c, others(Object.keys(RENK),3,[c,a,b]), `${a} ile ${b} karışınca ${c} elde edilir.`, {vis:`<div class="mix">${sw(a)}<b>+</b>${sw(b)}<b>=</b><span class="sw q">?</span></div>`}); }
function renkTanima(){ const c = one(Object.keys(RENK)); return Q("Bu renk hangisidir?", c, others(Object.keys(RENK),3,[c]), `Bu renk: ${c}.`, {vis:`<div class="bigsw" style="background:${RENK[c]}"></div>`}); }
function renkKurami(){ const t = R(4);
  if(t===0) return Q("Hangisi bir <b>ana renk</b>tir?", one(["Kırmızı","Sarı","Mavi"]), others(["Turuncu","Yeşil","Mor","Pembe","Gri"],3,[]), "Ana renkler: kırmızı, sarı ve mavidir. Diğer renkler bunların karışımıyla elde edilir.");
  if(t===1){ const [a,b] = one(ZITR); return Q(`${sw(a)} <b>${a}</b> renginin <b>zıt (tamamlayıcı)</b> rengi hangisidir?`, b, others(Object.keys(RENK),3,[a,b]), "Zıt renk çiftleri: kırmızı-yeşil, mavi-turuncu, sarı-mor."); }
  if(t===2) return Q("Hangisi <b>sıcak</b> bir renktir?", one(["Kırmızı","Turuncu","Sarı"]), others(["Mavi","Yeşil","Mor","Lacivert","Turkuaz"],3,[]), "Sıcak renkler: kırmızı, turuncu, sarı. Soğuk renkler: mavi, yeşil, mor.");
  return Q("Hangisi <b>soğuk</b> bir renktir?", one(["Mavi","Yeşil","Mor","Lacivert"]), others(["Kırmızı","Turuncu","Sarı","Pembe"],3,[]), "Soğuk renkler: mavi, yeşil, mor tonları.");
}
const ESERR = [["Mona Lisa","Leonardo da Vinci"],["Son Akşam Yemeği","Leonardo da Vinci"],["Yıldızlı Gece","Vincent van Gogh"],["Ayçiçekleri","Vincent van Gogh"],["Çığlık","Edvard Munch"],["Guernica","Pablo Picasso"],["İnci Küpeli Kız","Johannes Vermeer"],["Belleğin Azmi","Salvador Dalí"],["Nilüferler","Claude Monet"],["Sistine Şapeli tavan freskleri","Michelangelo"],["Kaplumbağa Terbiyecisi","Osman Hamdi Bey"],["Venüs'ün Doğuşu","Sandro Botticelli"],["Gece Devriyesi","Rembrandt"]];
const RESSAM = [["Osman Hamdi Bey","İstanbul Arkeoloji Müzesi'nin kurucusu ve 'Kaplumbağa Terbiyecisi'nin ressamı"],["Şeker Ahmet Paşa","Natürmort ve manzaralarıyla tanınan ilk asker ressamlarımızdan"],["İbrahim Çallı","Türk izlenimciliğinin öncüsü 'Çallı Kuşağı'nın adını veren ressam"],["Hoca Ali Rıza","Manzara resimleriyle ünlü asker ressam"],["Fikret Mualla","Paris'te yaşamış, kafe ve sokak sahneleriyle tanınan ressam"],["Bedri Rahmi Eyüboğlu","Halk motiflerini modern resme taşıyan ressam ve şair"],["Abidin Dino","Çizgi ve desenleriyle ünlü, Paris'te yaşamış ressam"]];
const AKIM = [["Empresyonizm (İzlenimcilik)","Claude Monet"],["Kübizm","Pablo Picasso"],["Sürrealizm (Gerçeküstücülük)","Salvador Dalí"],["Rönesans","Leonardo da Vinci"],["Ekspresyonizm (Dışavurumculuk)","Edvard Munch"]];
const GELENEK = [["Ebru","Su üzerine serpilen boyalarla kâğıda desen aktarma sanatı"],["Hat","Arap harfleriyle güzel yazı yazma sanatı"],["Tezhip","El yazması kitapları altın yaldız ve boyayla süsleme sanatı"],["Minyatür","Kitap sayfalarına yapılan küçük, ayrıntılı resim sanatı"],["Çini","Sırlı seramik karo ve kaplara desen yapma sanatı"],["Kat'ı","Kâğıt oyma ile süsleme sanatı"],["Telkari","İnce gümüş ya da altın tellerle süs eşyası yapma sanatı"],["Kilim dokuma","Tezgâhta motifli yaygı dokuma sanatı"]];

// ============ DERSLER ============
window.DERSLER = {
turkce:{ad:"Türkçe", ikon:"📝", renk:"#e0574f", modlar:[
  {id:"es", ad:"Eş Anlamlılar", gen:pairQ(ES, a=>`<b>"${a}"</b> kelimesinin eş anlamlısı hangisidir?`, b=>`<b>"${b}"</b> kelimesinin eş anlamlısı hangisidir?`, (a,b)=>`"${a}" ile "${b}" eş anlamlıdır.`)},
  {id:"zit", ad:"Zıt Anlamlılar", gen:pairQ(ZIT, a=>`<b>"${a}"</b> kelimesinin zıt anlamlısı hangisidir?`, b=>`<b>"${b}"</b> kelimesinin zıt anlamlısı hangisidir?`, (a,b)=>`"${a}" ile "${b}" zıt anlamlıdır.`)},
  {id:"yazim", ad:"Doğru Yazım", gen:()=>{ const [d,y] = one(YAZIM); return Q("Hangisinin yazımı <b>doğrudur</b>?", d, [y, ...others(YAZIM.map(x=>x[1]),2,[y])], `Doğru yazım: "${d}" (yanlış: "${y}").`); }},
  {id:"deyim", ad:"Deyimlerin Anlamı", gen:pairQ(DEYIM, a=>`<b>"${a}"</b> deyiminin anlamı nedir?`, b=>`"${b}" anlamına gelen deyim hangisidir?`, (a,b)=>`${a}: ${b}.`)},
  {id:"atasozu", ad:"Atasözü Tamamlama", gen:atasozuTamamla},
  {id:"hece", ad:"Hece Sayısı", gen:heceSay},
  {id:"uyum", ad:"Büyük Ünlü Uyumu", gen:unluUyumu},
  {id:"anagram", ad:"Harf Karıştırma", gen:harfKaristir},
  {id:"alfabe", ad:"Alfabetik Sıra", gen:alfabe},
]},
matematik:{ad:"Matematik", ikon:"➗", renk:"#3f7fe0", modlar:[
  {id:"carpim", ad:"Çarpım Tablosu", gen:carpim},
  {id:"islem", ad:"Dört İşlem", gen:dortIslem},
  {id:"kesir", ad:"Kesirler", gen:kesir},
  {id:"yuzde", ad:"Yüzdeler", gen:yuzde},
  {id:"denklem", ad:"Denklemler", gen:denklem},
  {id:"uslu", ad:"Üslü ve Köklü Sayılar", gen:uslu},
  {id:"geo", ad:"Geometri", gen:geometri},
  {id:"birim", ad:"Birim Dönüşümü", gen:birim},
  {id:"bol", ad:"Bölünebilme", gen:bolunebilme},
  {id:"asal", ad:"Asal Sayılar", gen:asal},
  {id:"ebob", ad:"EBOB - EKOK", gen:ebob},
  {id:"oruntu", ad:"Örüntüler", gen:oruntu},
]},
fen:{ad:"Fen Bilimleri", ikon:"🔬", renk:"#2fb38a", modlar:[
  {id:"organ", ad:"Vücudumuz ve Sistemler", gen:()=>{ const [o,s] = one(ORGAN); return Q(`<b>${o}</b> hangi sisteme aittir?`, s, others(ORGAN.map(x=>x[1]),3,[s]), `${o}: ${s}.`); }},
  {id:"hayvan", ad:"Canlıların Sınıflandırılması", gen:()=>{ const [h,s] = one(HAYVAN); return Q(`<b>${h}</b> hangi canlı grubundadır?`, s, others(HAYVAN.map(x=>x[1]),3,[s]), `${h}: ${s}.${h==="Yunus"||h==="Balina"||h==="Yarasa"?" Yavrularını emzirdikleri için memelidirler.":""}${h==="Penguen"||h==="Devekuşu"?" Uçamasa da tüylü ve yumurtlayan bir kuştur.":""}`); }},
  {id:"gezegen", ad:"Güneş Sistemi", gen:gezegen},
  {id:"hal", ad:"Maddenin Hâlleri", gen:hal},
  {id:"besin", ad:"Besin Grupları", gen:()=>{ const [b,g] = one(BESIN); return Q(`<b>${b}</b> en çok hangi besin grubunda yer alır?`, g, others(BESIN.map(x=>x[1]),3,[g]), `${b}: ${g} bakımından zengindir.`); }},
  {id:"birimf", ad:"Fiziksel Büyüklükler", gen:pairQ(FUNIT, a=>`<b>${a}</b> büyüklüğünün SI birimi nedir?`, b=>`<b>${b}</b> hangi büyüklüğün birimidir?`, (a,b)=>`${a}: ${b}.`)},
  {id:"hiz", ad:"Hız - Yol - Zaman", gen:hiz},
  {id:"enerji", ad:"Enerji Kaynakları", gen:()=>{ const [a,b] = one(ENERJI); return Q(`<b>${a}</b> hangi enerji kaynağını kullanır?`, b, others(ENERJI.map(x=>x[1]),3,[b]), `${a}: ${b}.`); }},
]},
sosyal:{ad:"Sosyal Bilgiler", ikon:"🌍", renk:"#e0a72e", modlar:[
  {id:"bolge", ad:"İller ve Bölgeler", gen:ilBolge},
  {id:"komsu", ad:"Komşularımız", gen:komsu},
  {id:"gunler", ad:"Millî Bayram ve Günler", gen:pairQ(GUN, a=>`<b>${a}</b> hangi bayram ya da anma günüdür?`, b=>`<b>${b}</b> hangi tarihtedir?`, (a,b)=>`${a}: ${b}.`)},
  {id:"vatandas", ad:"Vatandaşlık ve Yönetim", gen:vatandas},
  {id:"olcek", ad:"Harita ve Ölçek", gen:olcek},
]},
tarih:{ad:"Tarih", ikon:"📜", renk:"#c7782e", modlar:[
  {id:"kronoloji", ad:"Kronolojik Sıralama", gen:kronoloji},
  {id:"once", ad:"Hangisi Daha Önce?", gen:hangisiOnce},
  {id:"yil", ad:"Olaylar ve Yıllar", gen:olayYili},
  {id:"yuzyil", ad:"Yüzyıl Hesaplama", gen:yuzyil},
]},
muzik:{ad:"Müzik", ikon:"🎵", renk:"#b65cff", modlar:[
  {id:"nota", ad:"Nota Okuma", gen:notaOku},
  {id:"kulak", ad:"Kulak Eğitimi (Tiz - Pes)", gen:kulakTiz},
  {id:"melodi", ad:"Melodi Hafızası", gen:melodiOyunu, ozel:"melodi"},
  {id:"sure", ad:"Nota Süreleri", gen:notaSure},
  {id:"calgi", ad:"Çalgılar", gen:()=>{ const [c,t] = one(CALGI); return Q(`<b>${c}</b> hangi tür çalgıdır?`, t, others(CALGI.map(x=>x[1]),3,[t]), `${c}: ${t} çalgı.`); }},
  {id:"besteci", ad:"Besteciler", gen:()=>{ if(Math.random()<.25){ const t = one(TB); return Q("Hangisi <b>Türk Beşleri</b>'nden biridir?", t, others(["Osman Zeki Üngör","Itri","Âşık Veysel","Beethoven","Dede Efendi","Neşet Ertaş"],3,[]), `Türk Beşleri: ${TB.join(", ")}.`); } const [a,b] = one(BESTE); return Q(`${a} kimdir?`, b, others(BESTE.map(x=>x[1]),3,[b]), `${a}: ${b}.`); }},
]},
resim:{ad:"Görsel Sanatlar", ikon:"🎨", renk:"#ff6f9f", modlar:[
  {id:"karisim", ad:"Renk Karışımları", gen:renkKarisim},
  {id:"kuram", ad:"Renk Bilgisi", gen:renkKurami},
  {id:"tanima", ad:"Renkleri Tanı", gen:renkTanima},
  {id:"eser", ad:"Ünlü Eserler", gen:pairQ(ESERR, a=>`<b>"${a}"</b> kimin eseridir?`, b=>`Hangisi <b>${b}</b> tarafından yapılmıştır?`, (a,b)=>`${a}: ${b}.`)},
  {id:"ressam", ad:"Türk Ressamlar", gen:()=>{ const [r,d] = one(RESSAM); return Q(`${d}: <b>kimdir?</b>`, r, others(RESSAM.map(x=>x[0]),3,[r]), `${r}: ${d}.`); }},
  {id:"akim", ad:"Sanat Akımları", gen:pairQ(AKIM, a=>`<b>${a}</b> akımının en tanınmış temsilcilerinden biri kimdir?`, b=>`<b>${b}</b> hangi sanat akımıyla özdeşleşmiştir?`, (a,b)=>`${a}: ${b}.`)},
  {id:"gelenek", ad:"Geleneksel Sanatlarımız", gen:pairQ(GELENEK, a=>`<b>${a}</b> nedir?`, b=>`"${b}" hangisidir?`, (a,b)=>`${a}: ${b}.`)},
]},
};
window.DERS_NOTA = NOTA;
})();
