# AraçKontrol

2016 Renault Fluence 1.5 dCi otomatik, çevrilen kontak anahtarlı araç için hazırlanan **Expo / React Native uygulama taslağı**. Android, iPhone ve tarayıcı önizlemesi aynı kaynak kodunu kullanır.

> Bu sürüm tamamen simülasyondur. Bluetooth taraması/eşleşmesi yapmaz, SIM808 veya SIM800L ile haberleşmez, sunucuya veya gerçek araca komut göndermez. Harita, yakıt ve akü bilgileri örnektir. Kapı/motor kontrol arayüzünün araç uyumu henüz doğrulanmamıştır.

**Güncel öncelik:** İlk gerçek prototip Bluetooth üzerinden kapı kilitleme/açma ve uzaktan motor çalıştırmaya odaklanacak. GSM, SIM kart ve konum sonraki aşamaya bırakıldı. Cihaz ekranı Bluetooth/çevrimdışı demo akışını sunar; mevcut konum ekranı örnek olarak korunur. Gerçek BLE yazılımı ve araç arayüzü henüz uygulanmadı. İlk test sırası: kart modelini doğrula → araçtan bağımsız BLE testi → uyumlu kilit arayüzü → doğrulanmış uzaktan çalıştırma modülü. [Ayrıntılı bağlantı planı](docs/donanim-baglantisi.md#iş-sırası).

**Başka bilgisayarda devam:** [DEVAM-NOTLARI.md](DEVAM-NOTLARI.md), kurulum komutlarını, USB/kart durumunu ve sıradaki geliştirme adımlarını içerir.

<p>
  <img src="docs/screens/aracim.png" width="250" alt="Araç kontrol ana ekranı" />
  <img src="docs/screens/konum.png" width="250" alt="Örnek konum ekranı" />
  <img src="docs/screens/cihaz.png" width="250" alt="Donanım ve demo bağlantı ekranı" />
</p>

## Çalıştırma

Node.js 24 LTS ve npm ile:

```sh
npm ci
npm run web
```

Tarayıcı: **http://localhost:8094**

Telefonda Expo Go ile denemek için `npm start` çalıştırıp aynı yerel ağdaki telefondan gösterilen QR'ı okutun. Kullanılan Expo SDK 58'i destekleyen Expo Go sürümü gerekir. Bu QR uygulama önizlemesi içindir; araç eşleştirme anahtarı değildir.

```sh
npm run typecheck
npm run lint
npm test
npm run build:web
npm run test:ui
```

`test:ui`, önce web dışa aktarımının `dist/` içinde hazırlanmasını bekler. Playwright Chromium ilk kez kullanılacaksa `npx playwright install chromium` gerekir.

## Doğrulanan kontroller

- TypeScript ve Expo ESLint kontrolleri başarılı.
- **17 durum/emniyet testi** ve **6 tarayıcı senaryosu** geçti.
- 320, 390, 768 ve 1440 piksel genişliklerde yatay taşma ve JavaScript konsol hatası kontrol edildi.
- Android, iOS ve web kod paketleri `npm run build:bundles` ile dışa aktarıldı. Bu işlem imzalı APK/IPA üretimi veya gerçek cihaz testi değildir.
- npm bağımlılık taramasında bilinen açık bulunmadı; Expo bağımlılık uyum kontrolü geçti.

## Ekranlar

- **Aracım:** Temsili araç çizimi, kilitleme/açma, motor çalıştırma/durdurma, süre sayacı, örnek akü/yakıt ve bağlantı durumu.
- **Konum:** Sivas merkezde açıkça işaretlenmiş örnek konum, temsili harita, yakınlaştırma ve dış haritada açma.
- **Geçmiş:** Demo işlemleri, bağlantı değişimleri, engellenen komutlar ve filtreleme. Oturum içidir; uygulama yeniden açılınca temizlenir.
- **Cihaz:** Bluetooth/çevrimdışı demo seçimleri, sonraya bırakılan GSM donanımları ve emniyet senaryoları.

Komutlar bir onay penceresinden geçer. Çalıştırma için açık hava onayı istenir. Vites P dışında, kaput açık, park freni bırakılmış, kapılar açık/kilitsiz veya akü düşükken çalıştırma engellenir. Telemetri 30 saniyeden eskiyse yenileme istenir. Bekleyen komut 5 saniyede sona erer; bağlantı değişiminde ve demo sıfırlandığında uygulanmaz. Zamanlayıcı hareket halindeki örnek motoru durdurmaz.

## Elinizdeki donanımlara göre plan

| Donanım | Rol |
| --- | --- |
| ESP32 kontrol kartı | Bluetooth LE ve cihaz yazılımı; röleli/rölesiz seçeneğin tam modeli doğrulanacak |
| SIM808 geliştirme kartı | **2G / GPRS + GPS**; ana modem/konum kartı |
| SIM800L | **2G / GPRS**, bağımsız GPS alıcısı yok; alternatif haberleşme kartı |
| Korumalı otomotiv güç devresi | Gerilim darbeleri, ters kutup ve akü koruması; kart modeli/özellikleri ayrıca doğrulanacak |
| Araç kontrol modülü | Kapı ve uzaktan çalıştırma için hâlâ seçilecek/doğrulanacak |

SIM808 ve SIM800L **4G modem değildir**. İnternet yolu, kullanılacak SIM hattının 2G/GPRS erişimi ve güvenli haberleşme denemeleriyle doğrulanmalıdır. SIM808 geliştirme kartının besleme girişiyle çıplak SIM800L/SIM808 modül beslemesi aynı değildir; küçük SIM800L kartına araç 12 V'u doğrudan verilmez. Yazılım pinleri ve voltajları, eldeki kartların etiket/şemaları doğrulandıktan sonra belirlenecek.

Kaynaklar: [Robotistan SIM808 kartı, ürün 17718](https://www.robotistan.com/sim808-gsmgprsgps-gelistirme-karti-arduino-ve-raspberry-pi-uyumlu-7381), [SIMCom SIM808 veri sayfası](https://cdn-shop.adafruit.com/product-files/2637/SIM808%20SPEC_V1507.pdf).

Gerçek cihaza geçiş adımları ve veri sözleşmesi: [docs/donanim-baglantisi.md](docs/donanim-baglantisi.md).

## Proje yapısı

```text
src/app/                 Expo Router ekranları ve alt menü
src/components/          Ortak arayüz, özgün SVG çizimler, komut penceresi
src/domain/vehicle.ts    Saf durum modeli, emniyet kuralları, demo taşıma katmanı
src/state/              Ekranlar arasında paylaşılan oturum
tests/                  Emniyet ve tarayıcı testleri
docs/                   Donanım ve güvenli entegrasyon planı
```

Kendi çizimlerimiz kullanılmıştır; araç görseli temsili bir sedandır. Renault'nun resmî uygulaması değildir. Paket kimlikleri geliştirme için taslaktır; mağaza kaydı yapılmadı. `eas.json` daha sonra kurulacak Expo Build hesabıyla dahili Android APK üretimi için başlangıç ayarı içerir; bu çalışmada imzalı APK/IPA üretilmedi veya mağazaya gönderilmedi.
