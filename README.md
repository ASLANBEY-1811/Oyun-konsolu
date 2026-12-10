# Oyun Kutusu 🎮

Tek uygulamada Türkçe mini oyun koleksiyonu. Açılışta katalogdan istediğin oyunu seç.

| Oyun | Nasıl oynanır |
|---|---|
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

Soru eklemek için `www/games/sorular.js` dosyasındaki ilgili listeye `[soru, doğru, yanlış1, yanlış2, yanlış3, açıklama]` biçiminde satır eklemek yeterli.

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
