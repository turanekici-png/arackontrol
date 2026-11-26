# Gerçek donanım bağlantısına geçiş

## Mevcut sürüm

`DemoVehicle` bir test adaptörüdür. Gerçek Bluetooth, SMS, GPRS, röle, CAN veya motor çıkışı içermez. Uygulamadaki emniyet koşulları, gerçek kart üzerinde de uygulanması gereken davranışların demo karşılığıdır; araçta emniyet sağlandığına dair kanıt değildir.

Kullanıcının belirttiği araç: **Renault Fluence, 2016, 1.5 dizel, otomatik, çevrilen kontak anahtarı**. Elde başlangıçta ESP32-S3 olarak belirtilen kontrol kartı, SIM808 geliştirme kartı, SIM800L alternatif modemi ve korumalı otomotiv güç devresi var. Son paylaşılan seçenek Robotistan 24203 dört röleli ESP32 kartı; satıcı bunu ESP32-WROOM olarak tanımlıyor. Kullanıcı rölesiz bir seçeneği de olduğunu belirtti. Kullanılacak kontrol kartının tam modeli ve revizyonu henüz fiziksel olarak okunmadı; S3 varsayımıyla firmware veya pin ataması yapılmayacak.

## İş sırası

Kullanıcı önceliği: **Önce Bluetooth ile kilit açma/kilitleme ve uzaktan motor çalıştırma. GSM ve konum sonraki aşama.** İlk testin SIM kart, internet veya GPS fix bağımlılığı olmayacak.

1. **Kartı tanımla:** ESP32 kartının tam modeli, programlama bağlantısı ve besleme girişini doğrula. Paylaşılan dört röleli kartın ürün kodu Robotistan **24203**; ESP32-S3 olduğu varsayılmayacak. Rölesiz kartın tam modeli ayrıca okunacak. İlk yazılım hedefi bu bilgiye göre seçilecek.
2. **Araçtan bağımsız Bluetooth testi:** Telefona kurulacak yerel BLE geliştirme sürümüyle cihaz bulma, fiziksel sahiplik doğrulaması, bağlantı ve komut yanıtını dene. Komutları önce düşük gerilimli test yükünde veya seri günlükte doğrula. Bu aşamada araç kilidi, kontak veya marş bağlantısı yapılmaz. Mevcut uygulama hâlâ yalnız simülasyon içerir.
3. **Kilit arayüzü:** Üretici ve uzman montajcıyla anahtarlı 2016 Fluence için desteklenen kilit kontrolünü ve durum geri bildirimini doğrula. Yalnız belgelenmiş harici kontrol girişleri veya protokol kullanılacak. Rölenin anahtarlanması, araç kilidinin açıldığının doğrulaması sayılmaz.
4. **Uzaktan çalıştırma:** Aynı araç için uyumlu çalıştırma modülü ve durum girişlerini seç. P, hız, park freni, kaput, motor çalışma durumu ve orijinal anahtarla sürücü devralması araç üzerinde doğrulanmalı. Uygulamadaki örnek değerler gerçek başlatmaya izin vermez; bilinmeyen durumda çalıştırma reddedilir. Genel CAN araç listesi ve dört röle bulunması, tek başına çalıştırma uyumunu kanıtlamaz.
5. **Kontrollü araç testi ve montaj:** Açık havada, park halinde, gözetimli deneme yap. Bağlantı kaybı, yeniden başlama, süre aşımı, tekrar komut ve yetkisiz telefon senaryolarını doğrula. Ürün seviyesinde güç darbeleri, uyku/akü tüketimi ve sıcaklık test edilmeli. Bluetooth bağlantısının kesilmesi sürüşteki motoru durdurma nedeni değildir.
6. **Sonraki aşama — GSM ve konum:** SIM808 besleme/UART seviyeleri, GPS verisi, hat, APN, 2G erişimi ve güvenli internet bağlantısını ayrıca doğrula. Modern TLS/sunucu sertifikası doğrulamasını modem/ESP32 ağ yığını üzerinde test et. Uyumsuzlukta düz HTTP/TCP veya açık metin SMS ile araç komutu açma.

İlk aşama için ana işlemci tercihi **USB üzerinden programlanabilen, BLE destekli rölesiz ESP32 geliştirme kartı**. Röleli kart, mevcutsa araçtan bağımsız düşük gerilimli masa testi için değerlendirilebilir. Dört genel amaçlı röle bir immobilizer/uzaktan çalıştırma modülü değildir. Üzerinde geniş DC giriş aralığı yazması otomotiv gerilim darbelerine dayanım kanıtı değildir; kalıcı araç montajı için korumalı besleme ve araca uygun arayüz ayrıca gerekir. Röle pinleri, aktif seviyesi ve açılış davranışı doğrulanmadan çıkış yazılımı hazırlanmayacak.

Paylaşılan kartın satıcı kaydı: [Robotistan ESP32 4 Kanal WiFi Bluetooth Röle Modülü, ürün 24203](https://www.robotistan.com/esp32-4-kanal-wifi-bluetooth-role-modulu). Sayfa BLE, UART programlama ve genel amaçlı röle çıkışlarını belirtiyor; Fluence uyumluluğu veya otomotiv yeterliliği belgesi sunmuyor. Rölesiz seçeneğin ürün bağlantısı/fotoğrafı henüz paylaşılmadı.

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
