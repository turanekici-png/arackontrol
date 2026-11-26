# Gerçek donanım bağlantısına geçiş

## Mevcut sürüm

`DemoVehicle` bir test adaptörüdür. Gerçek Bluetooth, SMS, GPRS, röle, CAN veya motor çıkışı içermez. Uygulamadaki emniyet koşulları, gerçek kart üzerinde de uygulanması gereken davranışların demo karşılığıdır; araçta emniyet sağlandığına dair kanıt değildir.

Kullanıcının belirttiği araç: **Renault Fluence, 2016, 1.5 dizel, otomatik, çevrilen kontak anahtarı**. Elde ESP32-S3, SIM808 geliştirme kartı, SIM800L alternatif modemi ve korumalı otomotiv güç devresi var. Kartların tam revizyonları, güç kapasitesi, SIM hattı ve IMEI/şebeke durumu henüz fiziksel olarak okunmadı.

## İş sırası

1. **Masaüstü besleme ve seri port:** Kart etiketleri ve şemalarıyla besleme/UART seviyelerini doğrula. SIM808'in yanıtlarını ve GPS verilerini masaüstünde oku; araca kilit/çalıştırma bağlantısı kurma.
2. **Salt okunur telemetri:** ESP32-S3'ten telefona güvenli Bluetooth LE ile GPS fix durumu, konum ve ölçüm zamanını taşı. Akü ölçümünü uygun korumalı ölçüm devresiyle ayrıca doğrula. Yakıt ve vites bilgisi SIM808'den kendiliğinden gelmez.
3. **GPRS:** Hat, APN ve 2G kapsamasını doğrula. Modern TLS/sunucu sertifikası doğrulamasını modem/ESP32 ağ yığını üzerinde test et. Uyumsuzlukta düz HTTP/TCP veya açık metin SMS ile araç komutu açma.
4. **Araç arayüzü:** Üretici ve uzman montajcıyla anahtarlı 2016 Fluence için desteklenen kilit/çalıştırma modülünü, durum geri bildirimlerini ve dış kontrol API'sini doğrula. Genel CAN araç listesi tek başına tam çalıştırma uyumunu kanıtlamaz.
5. **Emniyet ve araca montaj:** P, hız, park freni, kaput, kapı, motor çalışma durumu ve anahtarla sürücü devralması kart üzerinde doğrulanmalı. Yakınında çalışma yapılan veya kapalı alandaki araç uzaktan çalıştırılmamalı. Ürün seviyesinde güç darbeleri, uyku/akü tüketimi, sıcaklık ve bağlantı kaybı test edilmeli.

## Önerilen katmanlar

```text
Telefon ── kimliği doğrulanmış Bluetooth LE ── ESP32-S3
Telefon ── HTTPS ── yetkili sunucu ── şifreli GPRS bağlantısı ── ESP32-S3 / SIM808
ESP32-S3 ── belgeli seri arayüz ── SIM808 GPS/GPRS
ESP32-S3 ── onaylanmış kontrol arayüzü ── araca özel kilit/çalıştırma modülü
```

Bluetooth eşleşmesi fiziksel sahiplik doğrulaması ve cihaza özgü anahtarla yapılmalı. Bluetooth adı/MAC adresi kimlik doğrulama yerine geçmez. Telefon kaybolduğunda yetki iptali, sunucu/cihaz kimlik doğrulaması, imzalı güncelleme ve komut denetim kaydı gerçek sürümün parçalarıdır. Bunlar bu taslakta uygulanmış değildir.

Gerçek Bluetooth LE entegrasyonu için seçilecek yerel BLE kütüphanesi, Expo Go yerine bir development build gerektirir. Mevcut Expo Go önizlemesi yalnız simülasyonu çalıştırır; işletim sisteminden Bluetooth veya konum izni istemez.

## Telemetri sözleşmesi taslağı

```json
{
  "version": 1,
  "vehicleId": "provisioning-ile-atanacak",
  "sequence": 17,
  "measuredAt": "2026-11-26T12:00:00Z",
  "position": { "fix": true, "lat": 39.7505, "lon": 37.015, "accuracyM": 12 },
  "batteryVoltage": null,
  "gear": null,
  "speedKph": null,
  "hoodClosed": null,
  "handbrake": null,
  "locked": null,
  "engine": "unknown"
}
```

Bu JSON yalnız sözleşme örneğidir; konum Sivas merkezde örnek bir noktadır. Ölçülmeyen değerler `null`/`unknown` kalır. Demo değerleri gerçek sensör değerleriyle birleştirilmez. Konum yaşı ve bağlantı kaybı kullanıcıya gösterilir. GPS hızının 0 görünmesi tek başına park/vites doğrulaması sayılmaz.

## Komut işleme kuralları

- Yetkili kullanıcı + atanmış cihaz + tekil komut kimliği + tekrar kullanımı önleyen sayaç/nonce.
- İmzalı/kimliği doğrulanmış kısa süreli komut; süresi dolan komut bağlantı geri gelince çalıştırılmaz.
- `alındı`, `uygulandı`, `reddedildi` ayrı durumlar. Sunucunun komutu alması aracın kilitlendiği anlamına gelmez.
- Başlatma koşulları hem gönderim öncesinde hem uygulama anında cihaz üzerinde değerlendirilir. Bilinmeyen sensör/durumda başlatma reddedilir.
- Bir defada tek komut. Tekrar gönderim aynı komut kimliğiyle çoğaltılmaz; sürüş sırasında motor kapatma uygulanmaz.
- Motor çalışma süresi cihazda sınırlandırılır; sürücü devralması doğrulanır. Uygulamanın kapanması veya internetin kesilmesi emniyeti bozmaz.

Kodda doğrudan gerçek röle/çalıştırma çıkışı eklenmeden önce bu adımların araç özelinde test edilmesi gerekir.
