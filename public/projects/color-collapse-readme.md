# COLOR COLLAPSE: NEON PARTY

Mobil öncelikli, tamamen dokunmatik, sonsuz ilerlemeli 2D neon arcade oyunu.
Tüm oyun **tek bir HTML dosyasında** çalışır; internet bağlantısı, harici kütüphane,
görsel veya ses dosyası gerektirmez. Bütün grafikler Canvas API ile kodla çizilir,
tüm sesler Web Audio API ile kodla üretilir.

---

## 📦 Klasör Yapısı

```
COLOR-COLLAPSE-NEON-PARTY/
├── README.md                  → Bu dosya
├── OYUN-DEMO/
│   └── color-collapse-neon-party.html   → OYNANABİLİR TAM OYUN (tek dosya)
└── KAYNAK-KOD/                → Aynı kodun katman katman ayrılmış hâli (okuma/inceleme için)
    ├── 01-frontend-yapi-ve-ui-css.html
    ├── 02-ayarlar-veri-ve-servis-katmani.js
    ├── 03-grafik-pist-desenleri-karolar.js
    ├── 04-oyuncu-botlar-mobil-kontrol.js
    ├── 05-ui-katmani.js
    ├── 06-oyun-motoru-durum-makinesi.js
    ├── 07-oyun-mantigi-tur-ve-skor.js
    └── 08-ana-dongu-render-grafik.js
```

> **ÖNEMLİ:** Oyunu çalıştırmak için yalnızca `OYUN-DEMO/color-collapse-neon-party.html`
> dosyasını mobil tarayıcıda açman yeterli. `KAYNAK-KOD` klasöründeki dosyalar aynı kodun
> parçalara ayrılmış kopyasıdır; inceleme kolaylığı içindir, tek başlarına çalışmazlar.
> (01'den 08'e kadar sırayla birleştirilirse tam oyun dosyası elde edilir.)

---

## 🗂 Katmanların İçeriği

| Dosya | Katman | İçerik |
|---|---|---|
| **01-frontend-yapi-ve-ui-css.html** | Frontend / UI / UX | Tüm HTML iskeleti (HUD, joystick, güçlendirme butonları, menü, öğretici, ayarlar, duraklatma, Game Over, yön uyarısı ekranları) ve tüm CSS (neon tema, buton durumları, animasyonlar, safe-area, dokunma kuralları) |
| **02-ayarlar-veri-ve-servis-katmani.js** | Yerel Backend / Veri | `CONFIG` merkezi ayar nesnesi, durum sabitleri, 14 renkli palet, güçlendirme türleri ve nadirlik ağırlıkları, `StorageService` (localStorage + doğrulama + bellek içi yedek), `AudioManager` (Web Audio ile üretilen tüm sesler), `HapticManager` (titreşim), `ParticleSystem`, `NotificationManager` |
| **03-grafik-pist-desenleri-karolar.js** | Grafik / Oyun Dünyası | 13 pist üretim deseni, renk körlüğü modu desen çizimleri, güçlendirme simgeleri (Canvas + SVG vektörel), `TileGrid` (karo veri modeli, ayak noktası tespiti, çökme/geri gelme animasyonları, önbelleğe alınmış karo çizimleri) |
| **04-oyuncu-botlar-mobil-kontrol.js** | Oyun Dünyası / Girdi | `Player` (fizik, atılma, ışınlanma, vektörel karakter çizimi), `Bot` + `BotManager` (5 kişilik profili, hata payı, hologram yeniden doğuş), `PowerUpManager` (saha kapsülü), `MobileInputManager` (Pointer Events tabanlı analog joystick, pointerId takibi, ölü bölge) |
| **05-ui-katmani.js** | Sunum | `bindTap` dokunmatik buton yardımcısı, `UIManager` (HUD güncellemeleri, hedef renk paneli + geri sayım halkası, envanter yuvaları, ekran geçişleri, skor animasyonları, ayar/öğretici/Game Over ekranları) |
| **06-oyun-motoru-durum-makinesi.js** | Oyun Motoru | `Game` sınıfı: durum makinesi (`changeState`), tüm buton bağlantıları, duraklatma/devam, yön uyarısı, sekme arka plan yönetimi, canvas ölçekleme (devicePixelRatio), ekran sarsıntısı |
| **07-oyun-mantigi-tur-ve-skor.js** | Oyun Mantığı | Pist üretimi + doğrulama (hedef oran ayarı, tekrar koruması), hedef renk seçimi (geçmiş ağırlıklı), tur akışı (hazırlan → hedef → sayaç → kilit → çökme → sonuç → yenileme), skor + bonuslar (HIZLI KARAR, TEMİZ TUR, MERKEZDE), yeni rekor efekti, güçlendirme kullanımı (HIZ / ATILMA / IŞINLAN / ZAMAN) |
| **08-ana-dongu-render-grafik.js** | Render / Grafik | Tek `requestAnimationFrame` döngüsü, delta time sınırlama, sayaç sesleri, arka plan çizimi (neon bulutlar, yıldızlar, grid), efekt halkaları/dalgaları, dünya render sırası, oyun başlatma |

---

## ▶️ Nasıl Çalıştırılır

1. `OYUN-DEMO/color-collapse-neon-party.html` dosyasını telefonuna kopyala
   (WhatsApp/Telegram "kendine gönder", USB, Google Drive vb.).
2. Dosyaya dokun ve **Chrome / Safari** ile aç.
3. "BAŞLAMAK İÇİN DOKUN" butonuna bas — hepsi bu. İnternet gerekmez.

Bilgisayarda da çift tıklayarak açabilirsin; oyun mobil en-boy oranını koruyarak
ortalanır ve fare ile joystick sürüklenebilir (tasarım tamamen dokunmatik içindir).

## 🎮 Nasıl Oynanır

- Sol alttaki **joystick** ile hareket et.
- Üst panelde gösterilen **hedef rengi** süre bitmeden bul ve üzerine geç.
- Yanlış renkli karolar boşluğa düşer — tek canın var!
- Sağ alttaki **güçlendirmeleri** (HIZ, ATILMA, IŞINLAN, ZAMAN) doğru zamanda kullan.
- Oyun sonsuzdur; tur ilerledikçe süre kısalır, renkler benzeşir, güvenli alan daralır.

## ♿ Erişilebilirlik

Ayarlar ekranından: Renk Körlüğü Modu (her renge özel desen), Yüksek Kontrast,
Azaltılmış Hareket, Titreşim, Ses ve Efekt Yoğunluğu seçenekleri.

---

*Tüm kod, grafik ve sesler özgündür; harici hiçbir varlık kullanılmamıştır.*
