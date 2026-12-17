// Tüm oyunların ortak yardımcıları: kayıt, ses, titreşim, geri tuşu
window.OK = (function(){
  const PRE = "oyunkutusu_";
  function load(k, d){ try{ const v = localStorage.getItem(PRE+k); return v==null?d:JSON.parse(v); }catch(e){ return d; } }
  function save(k, v){ try{ localStorage.setItem(PRE+k, JSON.stringify(v)); }catch(e){} }
  const settings = Object.assign({sound:true, vib:true}, load("settings", {}));
  let actx = null, master = null;
  function ctx(){
    try{
      if(!actx){ actx = new (window.AudioContext||window.webkitAudioContext)(); master = actx.createGain(); master.gain.value = 0.9; master.connect(actx.destination); }
      if(actx.state === "suspended") actx.resume();
    }catch(e){ return null; }
    return actx;
  }
  function tone(freq, dur, type, vol, delay, slide){
    if(!settings.sound) return; const a = ctx(); if(!a) return;
    const t = a.currentTime + (delay||0), o = a.createOscillator(), g = a.createGain();
    o.type = type||"sine"; o.frequency.setValueAtTime(freq, t);
    if(slide) o.frequency.exponentialRampToValueAtTime(slide, t+dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol||0.2, t+0.01); g.gain.exponentialRampToValueAtTime(0.0001, t+dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+dur+0.05);
  }
  const sfx = {
    click(){ tone(800,0.04,"triangle",0.08); },
    move(){ tone(300,0.06,"triangle",0.08,0,200); },
    good(){ tone(660,0.1,"triangle",0.12); tone(990,0.12,"triangle",0.1,0.07); },
    bad(){ tone(200,0.18,"sawtooth",0.06,0,120); },
    win(){ [523,659,784,1047,784,1047].forEach((f,i)=>tone(f,0.2,"square",0.06,i*0.1)); },
    over(){ [392,330,262,196].forEach((f,i)=>tone(f,0.35,"triangle",0.15,i*0.16)); },
  };
  function vib(p){ if(!settings.vib) return; try{ navigator.vibrate && navigator.vibrate(p); }catch(e){} }
  function best(id){ return load(id+"_best", 0); }
  function setBest(id, v){ save(id+"_best", v); }
  function goCatalog(){ location.href = "../index.html"; }
  // Android geri tuşu: oyun kendi onBack'ini tanımlamazsa kataloğa döner
  window.onBack = window.onBack || function(){ goCatalog(); return true; };
  document.addEventListener("contextmenu", e=>e.preventDefault());
  addEventListener("keydown", e=>{ if(e.key==="Escape") window.onBack(); });
  // Yardım penceresi açıksa geri tuşu önce onu kapatır
  addEventListener("DOMContentLoaded", ()=>{ const ob = window.onBack; window.onBack = function(){ const h = document.getElementById("okHelpOv"); if(h && h.classList.contains("show")){ h.classList.remove("show"); return true; } return ob(); }; });
  // Kaydırma (swipe) algılama
  function swipe(el, cb){
    let sx=0, sy=0, on=false;
    el.addEventListener("pointerdown", e=>{ sx=e.clientX; sy=e.clientY; on=true; ctx(); });
    addEventListener("pointerup", e=>{
      if(!on) return; on=false;
      const dx=e.clientX-sx, dy=e.clientY-sy;
      if(Math.max(Math.abs(dx),Math.abs(dy))<24) return;
      cb(Math.abs(dx)>Math.abs(dy) ? (dx>0?"R":"L") : (dy>0?"D":"U"));
    });
  }
  // Oynama istatistikleri (ana ekrandaki profil, görevler ve başarımlar için)
  (function track(){
    const id = (location.pathname.split("/").pop()||"").replace(".html",""); if(!id) return;
    const d = new Date(), today = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
    const plays = load("plays", {}); plays[id] = (plays[id]||0) + 1; save("plays", plays);
    const rec = load("recent", []).filter(x=>x!==id); rec.unshift(id); save("recent", rec.slice(0,8));
    const t = load("today", {date:"", played:[]}); if(t.date!==today){ t.date = today; t.played = []; } if(!t.played.includes(id)) t.played.push(id); save("today", t);
  })();

  // ---- Sesli anlatım (cihaz destekliyorsa Türkçe okur) ----
  function say(text){ if(!settings.sound || !window.speechSynthesis) return; try{ speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = "tr-TR"; u.rate = 0.95; u.pitch = 1.15;
    const v = speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang)); if(v) u.voice = v; speechSynthesis.speak(u); }catch(e){} }
  // ---- "Nasıl oynanır?" öğreticisi: her oyun ilk açılışta bir kez gösterir, ? düğmesiyle tekrar açılır ----
  const HELP = {
    blok:["Blok Patlat","Alttaki parçaları sürükleyip tahtaya bırak.","Bir satırı ya da sütunu tamamen doldurunca patlar.","Art arda patlatma kombo puanı verir. Parça sığmazsa oyun biter."],
    "2048":["2048","Parmağını kaydır, tüm sayılar o yöne gider.","Aynı iki sayı çarpışınca birleşir.","2048 karesini yapmaya çalış!"],
    yilan:["Yılan","Kaydırarak yılanın yönünü değiştir.","Yemleri ye, uzadıkça hızlanır.","Duvara ya da kendine çarpma."],
    hafiza:["Hafıza Kartları","İki kart çevir.","Aynı resimler eşleşirse açık kalır.","Tüm çiftleri en az hamlede bul."],
    ucankus:["Uçan Kuş","Ekrana dokununca kuş kanat çırpar.","Borulara çarpmadan aradan geç."],
    xox:["XOX","Sırayla bir kareye işaret koy.","Yan yana, alt alta ya da çapraz 3 tanesini ilk dizen kazanır."],
    bilgi:["Bilgi Yarışması","Kategori ve soru sayısını seç.","Doğru şıkka dokun; açıklamayı oku, öğren.","Joker haklarını akıllıca kullan."],
    sudoku:["Sudoku","Her satır, sütun ve 3×3 kutuda 1–9 rakamları birer kez olmalı.","Bir kareye dokun, sonra alttaki rakamı seç.","Not modu ile olasılıkları işaretleyebilirsin."],
    mayin:["Mayın Tarlası","Kareyi açmak için dokun, bayrak için basılı tut.","Sayılar o karenin çevresindeki mayın sayısıdır.","Mayınsız tüm kareleri aç."],
    araba:["Araba Yarışı","Ekranın sağına ya da soluna dokunarak şerit değiştir.","Diğer araçlara çarpma, altınları topla."],
    hizlimat:["Hızlı Matematik","İşlemin sonucunu süre bitmeden seç.","Doğru cevaplar süre kazandırır."],
    carkifelek:["Çarkıfelek","Çarkı çevir, gelen puanla bir harf seç.","Harf ifadede varsa puan kazanırsın.","Biliyorsan ifadenin tamamını tahmin et."],
    kelimelik:["Kelimelik","5 harfli gizli kelimeyi 6 denemede bul.","Yeşil: doğru yer. Sarı: kelimede var ama yeri yanlış. Gri: yok."],
    seker:["Şeker Diyarı","Haritadan bir bölüm seç; üstte hedefler ve kalan hamle yazar.","Yan yana iki şekeri kaydırarak 3 ya da daha fazlasını hizala.","4'lü: çizgili şeker (satır/sütun). L ya da T: paketli şeker (patlama). 5'li: gökkuşağı şeker (tüm bir rengi siler).","İki özel şekeri birbirine kaydırırsan dev kombo olur! Jöleyi altındaki şekeri patlatarak, bezeyi yanında patlatarak temizle; kirazları aşağı indir."],
    bilardo:["Bilardo (8 top)","Masaya dokunarak ya da sürükleyerek nişan al; alttaki şeritle hassas ayar yap.","Soldaki GÜÇ çubuğunu aşağı çek ve bırak: ne kadar çekersen o kadar sert vurursun.","FALSO düğmesiyle beyaz topun neresine vuracağını seç: üst takip, alt geri çekme, yanlar falso.","İlk soktuğun topa göre düz (1-7) ya da çizgili (9-15) olursun. Grubunu bitirince 8'i sok. Faulde rakip beyaz topu istediği yere koyar."],
    masatenisi:["Masa Tenisi","Parmağını ekrana koy: kırmızı raket parmağını takip eder.","Top sana gelince raketi topa doğru savur; hızlı savurursan sert vurursun.","Sağa-sola savurarak yön ver; yukarı savurursan topspin, aşağı kesersen backspin olur.","Servis: raketi savur, top önce kendi tarafına sekip karşıya geçer. 11 sayıda set biter, 2 fark gerekir."],
    ordu:["Ordu Koşusu","Parmağını sağa-sola kaydırarak ordunu yönlendir.","Mavi kapılar ordunu büyütür (+ ve ×), kırmızılar küçültür (− ve ÷).","Kırmızı düşman ordularıyla çarpışırsın; testerelerden kaç.","Sonda devi yenecek kadar askerin olsun! Altınlarla başlangıç ordunu güçlendir."],
    minik:["Minik Yolculuk","Arabayı geri çek ve bırak: sapan seni fırlatır.","▶ gaz, ◀ fren. Havadayken ▶ burnu kaldırır, ◀ indirir.","Düz inmeye çalış, ters inersen araba devrilir. Sarı rampalar ve hız okları seni uçurur.","Altınlarla garajda motor, batarya, sapan ve tekerleği geliştir; yeni dünyaları aç."],
    tetris:["Tetris","Parçayı sağa-sola kaydır, dokunarak döndür.","Aşağı kaydırınca hızlı düşer.","Satırları doldurup temizle."],
    renk:["Renk Sırala","Bir tüpe dokun, sonra diğerine: üstteki renk oraya dökülür.","Sadece aynı rengin üstüne ya da boş tüpe dökebilirsin.","Her tüpte tek renk kalsın."],
    kaydir:["Kaydırmaca","Boşluğun yanındaki karolara dokunup kaydır.","Sayıları sıraya diz."],
    ders:["Ders Pratik","Bir ders ve alıştırma seç.","Sorular seviyene göre zorlaşır.","Yanlışların 'Hatalarım' bölümünde birikir; tekrar çöz."],
    iq:["Zeka Arenası","IQ testi ya da bir mod seç.","Uzman Soru Bankası'nda 1200 çok zor soru var; her soru için 90 saniyen olur.","Bir bölümü açmak için öncekinde en az %60 başarı gerekir."],
    calgi:["Çalgı Stüdyosu","Üstten bir çalgı seç ve çal.","Piyanoda 'Şarkı öğren' ile yeşil yanan tuşa basarak şarkı öğren.","Bağlamada ⚡ düğmesi elektro bağlamaya geçer. Kaydet ile çaldığını sakla."],
    notayagmuru:["Nota Yağmuru","Bir şarkı ya da sonsuz makam seç.","Kayan siyah karolara sırayla dokun; melodi senin dokunuşunla çalar.","Beyaz alana basma, karoyu kaçırma!"],
    satranc:["Satranç","Taşa dokun, gidebileceği kareler görünür.","Hedef kareye dokunarak oyna.","Rakip şahı mat et!"],
    penalti:["Penaltı","Topu kaleye doğru kaydırarak vur.","Kaydırma yönü ve hızı şutu belirler.","Kurtarışta kalecinin atlayacağı yöne dokun."],
    basket:["Basketbol","Topu potaya doğru yukarı kaydır.","Kaydırma uzunluğu atışın gücünü belirler.","Çembere değmeden giren atış bonus verir."],
    uzay:["Uzay Savunması","Gemiyi parmağınla sürükle, ateş kendiliğinden edilir.","Güçlendirmeleri topla, her 5 dalgada boss gelir."],
    macera:["Macera Koşusu","Sol-sağ düğmeleriyle yürü, zıpla düğmesiyle atla.","Düşmanların üstüne zıplayarak onları yen.","Bayrağa ulaşınca bölüm biter."],
    solitaire:["Solitaire","Kartlara dokununca uygun yere kendisi gider; sürükleyerek de taşıyabilirsin.","Sütunlarda renkleri değişen azalan sıra kur.","Tüm kartları As'tan Papaz'a yukarıdaki yuvalara diz."],
    dama:["Türk Daması","Taşlar ileri ve yana birer kare gider.","Taş alma zorunludur; en çok taşı alan hamle seçilmelidir.","Son sıraya ulaşan taş dama olur ve uzun gider."],
    balon:["Balon Patlat","Nişan almak için ekrana dokunup sürükle, bırakınca atılır.","Aynı renkten 3 ya da daha fazla balon patlar.","Alttaki balona dokunarak sıradaki balonla değiştir."],
    tugla:["Tuğla Kır","Raketi parmağınla sağa-sola kaydır.","Topu düşürmeden tüm tuğlaları kır.","Düşen güçlendirmeleri raketle yakala."],
    meyve:["Meyve Kes","Parmağını meyvelerin üstünden kaydırarak kes.","Tek hamlede 3+ meyve kombo yapar.","Bombaya dokunma; 3 meyve kaçırırsan oyun biter."],
    kule:["Kule Kur","Hareket eden blok tam üstteki bloğun hizasına gelince dokun.","Taşan kısım kesilir, blok küçülür.","Art arda mükemmel bırakış bloğu büyütür."],
    piksel:["Piksel Boya","Bir resim seç. Alttaki numaralı renklerden birine dokun.","Aynı numaralı kareleri boya: dokun ya da parmağını sürükle.","İki parmakla ya da ＋/－ ile yakınlaştır, boş yerden sürükleyerek kaydır.","💡 ipucu kareyi gösterir, 🪣 bölgeyi doldurur, 💣 çevreyi boyar. 📷 ile kendi fotoğrafını boya!"],
    boyama:["Boyama Atölyesi","Alttan bir renk seç.","Resmin bir bölümüne dokunarak boya.","Serbest çizim modunda parmağınla istediğini çiz."],
    pasta:["Pasta Atölyesi","Müşterinin istediği pastaya bak.","Katları, kremayı ve süsleri aynısı olacak şekilde ekle.","Sayıları doğru say, 'Teslim et'e bas!"],
    alfabe:["Harf Bahçesi","Harfi dinle, kesikli çizginin üstünden parmağınla geçerek yaz.","Sonra o harfle başlayan resmi bul.","Her harf bir çiçek açtırır!"],
    sayilar:["Sayı Parkı","Soruyu dinle ya da oku.","Nesneleri say, şekilleri tanı, örüntüyü tamamla.","Doğru cevaplar yıldız kazandırır."],
  };
  function help(force){
    const id = (location.pathname.split("/").pop()||"").replace(".html",""), H = HELP[id]; if(!H) return;
    if(!force && load("help_"+id, false)) return; save("help_"+id, true);
    let ov = document.getElementById("okHelpOv");
    if(!ov){ ov = document.createElement("div"); ov.id = "okHelpOv"; ov.className = "overlay"; document.body.appendChild(ov); }
    ov.innerHTML = `<div class="card okhelp"><div style="font-size:13px;color:var(--muted);font-weight:900;letter-spacing:1px">NASIL OYNANIR?</div><h2>${H[0]}</h2><ol>${H.slice(1).map(x=>`<li>${x}</li>`).join("")}</ol><button class="btn" id="okHelpGo">Anladım, başla!</button></div>`;
    ov.classList.add("show"); document.getElementById("okHelpGo").onclick = ()=>{ ov.classList.remove("show"); ctx(); };
  }
  addEventListener("DOMContentLoaded", ()=>{
    const id = (location.pathname.split("/").pop()||"").replace(".html",""); if(!HELP[id]) return;
    const h1 = document.querySelector(".topbar h1");
    if(h1){ const i = document.createElement("span"); i.className = "okInfo"; i.textContent = "?"; i.setAttribute("aria-label","Nasıl oynanır"); h1.appendChild(i); h1.style.cursor = "pointer"; h1.addEventListener("click", ()=>help(true)); }
    else { const b = document.createElement("button"); b.className = "okHelpBtn"; b.textContent = "?"; b.setAttribute("aria-label","Nasıl oynanır"); b.onclick = e=>{ e.stopPropagation(); help(true); };
      b.addEventListener("pointerdown", e=>e.stopPropagation()); document.body.appendChild(b); }
    setTimeout(()=>help(false), 350);
  });
  function show(id){ document.getElementById(id).classList.add("show"); }
  function hide(id){ document.getElementById(id).classList.remove("show"); }
  return {load, save, settings, ctx, tone, sfx, vib, best, setBest, goCatalog, swipe, show, hide, say, help, HELP};
})();
