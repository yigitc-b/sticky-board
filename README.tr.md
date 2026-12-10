# StickyBoard

**StickyBoard**, sürüklenebilir ve yeniden boyutlandırılabilir yapışkan notlar (Post-it) ile görsel kartlar sunan, çok dilli (**TR / EN / RU**) destekli ve kalıcı yerel kayda sahip bir masaüstü pano uygulamasıdır.

## Öne Çıkan Özellikler

- **Yapışkan Not Kartları:** Renk temalı (`theme-amber`, `theme-cyan`, `theme-rose`, `theme-mint`, `theme-lavender`) not oluşturma, satır içi başlık düzenleme (`Enter` ile onay, `Esc` ile iptal), metin yazma, fare/dokunmatik ile sürükleme ve sağ alt köşeden boyutlandırma.
- **Görsel Kartlar:** Bilgisayardan resim dosyası seçip panoya ekleme, görsel kart başlığını düzenleme, taşıma, boyutlandırma ve silme.
- **Çoklu Dil Desteği (TR / EN / RU):** Sağ üst çubuktan sayfa yenilenmeden anlık dil değiştirme; arayüz metinleri, onay penceresi, ipuçları ve yeni notların varsayılan başlıkları seçilen dile göre güncellenir.
- **Kalıcı Ayarlar (`config.json`):** Seçili dil ve ekran/pencere boyut ayarları Electron ana süreci (`main.js`) üzerinden `userData/config.json` dosyasına kaydedilir ve uygulama açıldığında otomatik yüklenir.
- **Kalıcı Pano Verisi:** Notlar, görseller, kart konumları ve boyutları `preload.js` üzerinden `window.stickyBoard` köprüsü aracılığıyla yerel depolamada saklanır.
- **Onaylı Temizleme:** Panodaki tüm not ve görselleri silmeden önce açılan onay penceresi (`ESC` veya `Vazgeç` ile iptal edilebilir).

# Kurulum ve Windows SmartScreen Uyarısı

Bu uygulama bağımsız olarak dağıtıldığı ve ticari bir kod imzalama sertifikasıyla imzalanmadığı için ilk çalıştırmada **Windows SmartScreen** *"Windows bilgisayarınızı korudu"* uyarısı gösterebilir. Kurulumu başlatmak için:

1. Açılan uyarı penceresinde **Daha fazla bilgi** bağlantısına tıklayın.
2. Alt kısımda beliren **Yine de çalıştır** butonuna basın.

## Proje Yapısı

```text
sticky-board/
├── build/
│   └── icon.ico        # Uygulama penceresi ve NSIS kurulum/kaldırıcı simgesi
├── ui/
│   ├── index.html      # Arayüz iskeleti, üst kontrol çubuğu ve onay modalı
│   ├── app.js          # Çeviri sözlüğü, kart oluşturma, sürükleme/boyutlandırma ve olaylar
│   └── style.css       # Pano arkaplanı, kart renk temaları, modal ve buton stilleri
├── main.js             # Electron ana süreci, pencere oluşturma ve config.json IPC işleyicileri
├── preload.js          # Güvenli contextBridge API köprüsü (window.stickyBoard)
├── package.json        # Proje kimliği, npm komutları ve electron-builder NSIS ayarları
├── .gitignore          # Git'e dahil edilmeyecek klasör ve dosyalar
├── README.md           # Proje dokümantasyonu
└── README.tr.md        # Türkçe Proje dokümantasyonu
