# AraçKontrol — Başka bilgisayarda devam

Güncelleme: **26 Kasım 2026**

Depo: <https://github.com/turanekici-png/arackontrol> · Dal: `main`

Bu proje SitapYönetim'den ayrı bir mobil uygulamadır. Önceki bilgisayardaki klasör `PROJELER/araçkontrol` idi; yeni bilgisayarda klasör adının `arackontrol` olması sorun oluşturmaz.

## Kaldığımız nokta

- Araç: **2016 Renault Fluence 1.5 dCi, otomatik, çevrilen kontak anahtarlı**.
- Kullanıcı önceliği: **Önce Bluetooth ile kapıları açma/kilitleme ve uzaktan motor çalıştırma. GSM ve konum daha sonra**.
- Expo / React Native uygulamasında Aracım, Konum, Geçmiş ve Cihaz ekranları var. Cihaz ekranı ilk aşama için Bluetooth/çevrimdışı demo seçeneklerini sunuyor.
- Uygulama **tamamen simülasyon**: gerçek BLE tarama/eşleşme, cihaz firmware'i, röle/CAN çıkışı veya araç kontrolü henüz geliştirilmedi. Ekrandaki sensör değerleri örnek. İmzalı APK/IPA üretilmedi.
- SIM808 (2G/GPRS + GPS), SIM800L (2G/GPRS) ve korumalı otomotiv besleme devresi kullanıcıda mevcut olarak bildirildi. İlk Bluetooth testi bunlara bağlı olmayacak.
- Kullanıcı Robotistan **24203**, dört röleli ESP32-WROOM kartını gösterdi ve rölesiz bir kartı da olduğunu söyledi. Daha önce sözü edilen ESP32-S3 modeli fiziksel olarak doğrulanmadı. Ana kontrol için tercih USB'den programlanabilen, BLE destekli rölesiz geliştirme kartı; tam model henüz belli değil.
- Kullanıcı kartı USB ile bağladığını bildirdi. Bu bilgisayardaki son kontrolde yalnız yerleşik **COM1** görüldü; ESP32'ye ait seri port veya tanımlanabilir USB aygıtı bulunamadı. Bu durum yeni bilgisayarda tekrar kontrol edilmeli; COM1 kartın portu olarak kabul edilmemeli.
- Kartın takılı halde net fotoğrafı/tam modeli, güç LED'i durumu ve veri aktarabilen USB kablosuyla yeniden deneme bekleniyor. Sürücü veya programlama yöntemi bu bilgiye göre seçilecek.
- Karta firmware yüklenmedi, flash silinmedi; araç tesisatına bağlantı yapılmadı.
- Fluence için uyumlu kilit/uzaktan çalıştırma arayüzü seçilmedi. Dört genel amaçlı röle veya genel bir CAN uyumluluk kaydı tek başına motor çalıştırma uyumunu kanıtlamaz.

## Yeni bilgisayarda uygulamayı açma

1. Git, VS Code ve **Node.js 24.x** kurun. Önceki bilgisayarda kullanılan sürümler Node **24.15.0**, npm **11.12.1** idi.
2. Projeleri saklayacağınız klasörde PowerShell açıp aşağıdaki komutları sırayla çalıştırın:

```powershell
git clone https://github.com/turanekici-png/arackontrol.git arackontrol
cd arackontrol
npm.cmd ci
npm.cmd run web
```

3. Tarayıcı önizlemesi: **http://localhost:8094**. Terminali açık tutun; kapatmak için `Ctrl+C` kullanın.
4. VS Code'da **Dosya → Klasör Aç** ile bu `arackontrol` klasörünü açın. Varsa terminalden `code .` de kullanılabilir.

Windows PowerShell'de `npm.ps1` çalıştırma ilkesi hatası çıkarsa yukarıdaki `npm.cmd` komutlarını kullanın; sistemin çalıştırma ilkesini değiştirmeniz gerekmez. macOS/Linux üzerinde komut adı `npm` olur.

Bu sürümün tarayıcı önizlemesi için `.env`, SIM kart, Firebase, sunucu veya imzalama anahtarı gerekmez. `node_modules`, `dist`, `.expo` ve test çıktıları Git'e eklenmez; `npm ci` ile bağımlılıklar yeni bilgisayarda kurulur. `package-lock.json` depoda tutulur.

## Sonraki geliştirme sırası

1. **USB ve kart modeli:** Bağlanan kartın tam modelini, USB-UART/native USB yolunu ve besleme/programlama girişini belirle. Önce aygıt/port envanterini oku; model doğrulanmadan pin ataması, sürücü seçimi veya firmware yükleme yapma.
2. **Araçtan bağımsız BLE prototipi:** Cihaz yazılımı ve gerçek yerel BLE uygulamasını geliştir. Cihaz bulma, fiziksel sahiplik doğrulaması, yetkili komut/yanıt ve bağlantı kaybı davranışını masaüstünde doğrula. Mevcut Expo Go önizlemesi simülasyondur; seçilecek yerel BLE kütüphanesi için uygun bir development build hazırlanmalı.
3. **Kapı kontrolü:** Anahtarlı 2016 Fluence için üretici/montajcı tarafından doğrulanmış arayüzü ve gerçek durum geri bildirimini belirle. Yalnız belgelenmiş protokol veya kontrol girişleri üzerinden entegre et.
4. **Uzaktan çalıştırma:** Uyumlu modülün araçtan aldığı P, hız, park freni, kaput ve motor durumu gibi koşulları doğrula. Orijinal anahtarla sürücü devralmasını test et. Bilinmeyen durumları örnek değerlerle doldurarak başlatmaya izin verme; açık havada, park halinde gözetimli test yap.
5. **GSM ve konum:** İlk dört adım doğrulandıktan sonra SIM808/GPRS ve GPS entegrasyonuna geç.

Ayrıntılar: [Donanım bağlantısı ve komut kuralları](docs/donanim-baglantisi.md).

## Son doğrulama durumu

Bluetooth önceliği değişikliklerinden sonra TypeScript, ESLint, web dışa aktarımı ve **6 Playwright senaryosu** geçti. Dar/geniş ekran, kilit komutları, motor onayı, kaput engeli, çevrimdışı/Bluetooth geçişi ve örnek konum ekranı kontrol edildi. İlk taslakta **17 durum/emniyet testi** de geçmişti. Bunlar gerçek kart/araç üzerinde doğrulama değildir.

Geliştirme sırasında gerektiğinde:

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd test
npm.cmd run build:web
npx.cmd playwright install chromium
npm.cmd run test:ui
```

## İki bilgisayar arasında çalışma

Bilgisayar değiştirmeden önce değişiklikleri inceleyip commit ve push yapın. Diğer bilgisayarda, çalışma ağacı temizken:

```powershell
git status
git pull --ff-only
npm.cmd ci
npm.cmd run web
```

Kaydedilmemiş yerel değişiklik veya çakışma varsa bunları incelemeden `reset --hard` ya da zorla push kullanmayın. Yeni bilgisayarın COM numarası farklı olabilir; cihaz kimlikleri ve yerel portlar depoya sabitlenmez.

## Yeni sohbete verilecek devam mesajı

> Bu, turanekici-png/arackontrol deposundaki AraçKontrol projesi. Önce DEVAM-NOTLARI.md ve docs/donanim-baglantisi.md dosyalarını oku. Önceliğimiz 2016 Renault Fluence 1.5 dCi otomatik, kontak anahtarlı araçta Bluetooth ile kapı kontrolü ve sonra uzaktan çalıştırma; GSM/GPS daha sonra. Mevcut uygulama simülasyon. Kaldığımız yer ESP32'nin USB'de tanınması ve tam kart modelinin doğrulanması. Yeni bilgisayardaki aygıtları kontrol ederek buradan devam et; gerçek BLE veya araç bağlantısı zaten yapılmış varsayma.
