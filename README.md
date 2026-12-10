# Oyun Kutusu 🎮

Tek uygulamada Türkçe mini oyun koleksiyonu. Açılışta katalogdan istediğin oyunu seç.

| Oyun | Nasıl oynanır |
|---|---|
| 🧱 Blok Patlat | Blokları 8x8 tahtaya sürükle, dolan satır/sütunları patlat |
| 🔢 2048 | Kaydırarak aynı sayıları birleştir, 2048'e ulaş |
| 🐍 Yılan | Elmaları ye, uza, duvara ve kendine çarpma |
| 🃏 Hafıza Kartları | Eşleri bul, en az hamlede bitir (3 zorluk) |
| 🐤 Uçan Kuş | Dokunarak uç, borulara çarpma |
| ❌⭕ XOX | Bilgisayara (kolay/zor) ya da arkadaşına karşı |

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
