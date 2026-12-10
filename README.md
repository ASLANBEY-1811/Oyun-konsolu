# Oyun Kutusu 🎮

Tek uygulamada Türkçe mini oyun koleksiyonu. Açılışta katalogdan istediğin oyunu seç.

| Oyun | Nasıl oynanır |
|---|---|
| 🎓 Ders Pratik | 7 ders, 51 alıştırma türü, sonsuz üretilen sorular. **Türkçe:** eş/zıt anlam, doğru yazım, deyimler, atasözü tamamlama, hece, büyük ünlü uyumu, harf karıştırma, alfabetik sıra. **Matematik:** çarpım tablosu, dört işlem, kesirler, yüzdeler, denklemler, üslü/köklü, geometri, birim dönüşümü, bölünebilme, asal, EBOB-EKOK, örüntüler. **Fen:** sistemler, canlı sınıfları, Güneş Sistemi, maddenin hâlleri, besinler, birimler, hız-yol-zaman, enerji. **Sosyal:** il-bölge, komşular, millî günler, vatandaşlık, ölçek. **Tarih:** kronolojik sıralama, hangisi önce, olay-yıl, yüzyıl. **Müzik:** porteden nota okuma, kulak eğitimi (tiz-pes), melodi hafızası (piyano), nota süreleri, çalgılar, besteciler. **Görsel Sanatlar:** renk karışımları, renk bilgisi, renk tanıma, ünlü eserler, Türk ressamlar, akımlar, geleneksel sanatlar. Uyarlanır zorluk (5 seviye), XP ve seviye, günlük hedef ve seri, Hatalarım kutusu, gelişim raporu |
| 🎡 Çarkıfelek | Çarkı çevir, ünsüz seç, sesli harf satın al, ifadeyi çöz. 12 kategoride 450+ Türkçe ifade, 5 turluk oyun |
| 🟩 Kelimelik | Türkçe Wordle: günün kelimesi + sınırsız mod, istatistikler |
| 🍬 Şeker Patlat | Üçlü eşleştirme, çizgili ve bomba şekerler, sonsuz bölüm |
| 🧱 Blok Düşür | Tetris: sakla, gölge parça, sıradaki 3 parça, hızlanan seviyeler |
| 🧪 Renk Sıralama | Renkleri tüplere ayır; her bölüm çözülebilir olarak üretilir, sonsuz bölüm |
| 🧩 Kaydırmalı Bulmaca | 3×3, 4×4, 5×5 |
| ❓ Bilgi Yarışması | İslam (İnanç ve İbadet, Kur'an, Siyer, İslam Tarihi), 9. sınıf ve üstü dersler (Matematik, Fizik, Kimya, Biyoloji, Tarih, Coğrafya, Edebiyat), Zeka (sayı dizileri), Genel Kültür. 10 soruluk turlar, süre, joker ve açıklamalar. Matematik ve Zeka soruları sonsuz üretilir |
| 🔢 Sudoku | Sonsuz üretilen, tek çözümlü bulmacalar; 4 zorluk, not alma, ipucu |
| 💣 Mayın Tarlası | 3 zorluk, bayrak modu, basılı tutarak bayrak |
| 🧱 Blok Patlat | Blokları 8x8 tahtaya sürükle, dolan satır/sütunları patlat |
| 🔢 2048 | Kaydırarak aynı sayıları birleştir |
| 🃏 Hafıza Kartları | Eşleri bul, en az hamlede bitir |
| ❌⭕ XOX | Bilgisayara (kolay/zor) ya da arkadaşına karşı |
| 🏎️ Trafik Yarışı | Trafikte makas at, altın topla, garajdan yeni araba al |
| ⚡ Hızlı Matematik | 60 saniyede zihinden işlem, seri çarpanı |
| 🐤 Uçan Kuş | Dokunarak uç, borulara çarpma |
| 🐍 Yılan | Elmaları ye, uza, çarpma |

Bilgi Yarışması'nda **1.378 hazır soru** vardır (artı sonsuz üretilen Matematik ve Zeka soruları). Tur uzunluğu 10, 25 veya 50 soru seçilebilir.

- `www/games/sorular.js` → elle yazılmış sorular. Eklemek için ilgili listeye `[soru, doğru, yanlış1, yanlış2, yanlış3, açıklama]` satırı ekleyin.
- `www/games/sorular-ek.js` → veri tablolarından kurulan sorular: 114 surenin sırası ve ayet sayıları (toplam 6236 kontrolüyle), peygamberler, Esmâ-i Hüsnâ, hicri aylar, 36 Osmanlı padişahı, elementler, 81 ilin plaka kodu, 102 ülkenin başkenti, yazar-eser eşleşmeleri.

Rekorlar her oyunun kartında görünür.

## İndir
Son sürüm için **Releases** sayfası: Android (APK), Windows (EXE), Mac (DMG).

## Yapı
- `www/index.html` → oyun kataloğu
- `www/games/` → oyunlar (`ortak.css` / `ortak.js` ortak görünüm ve ses)
- `android/` → Android uygulaması (WebView)
- `desktop/` → Windows / Mac uygulaması (Electron)
- `.github/workflows/build.yml` → her gönderimde otomatik derleme ve yayın

## Yeni oyun eklemek
1. `www/games/` içine yeni bir `.html` dosyası koy (`ortak.css` ve `ortak.js` kullan).
2. `www/index.html` içindeki `GAMES` listesine bir satır ve `ART` içine küçük bir çizim ekle.
