# BagTesisat — Tasarım notları

## Referans incelemesi

Tam Tesisat'ın ana sayfası, hizmet listesi ve iletişim sayfası doğrudan incelendi:

- https://tamtesisat.com.tr/
- https://tamtesisat.com.tr/hizmetlerimiz
- https://tamtesisat.com.tr/iletisim

Bu not, görsel dili ve etkileşim kalıplarını özetler; metin, marka, görsel veya arayüzü kopyalama amacı taşımaz.

## Referansta işe yarayan tasarım kalıpları

1. **İlk ekranda net hizmet ve konum:** Büyük, kolay taranan başlıkta tesisat hizmeti ve hizmet verilen şehir belirtiliyor. Bağcılar sitesi için başlık Bağcılar'ı öne çıkarmalı; diğer ilçeler ikincil kalmalı.
2. **Belirgin iletişim yolu:** Telefon ve WhatsApp gibi doğrudan iletişim seçenekleri üst bölümde ve sayfa içinde tekrar ediliyor. Bizde telefon numarası ve WhatsApp kullanımı doğrulanana kadar bu alanlar gerçek bağlantı gibi gösterilmemeli.
3. **Gerçek iş fotoğrafı:** Hero alanındaki tesisat işi fotoğrafı, hizmeti ziyaretçiye hızlıca anlatıyor. Aynı etki için işletmenin kendi fotoğrafı veya lisansı uygun, açıkça temsili bir görsel kullanılabilir; referans sitedeki görsel alınmamalı.
4. **Kısa güven/işleyiş işaretleri:** Kapsam, fiyatın netleştirilmesi ve iş sonrası kontrol gibi küçük bilgi etiketleri, sayfayı uzun açıklamadan daha hızlı taranabilir kılıyor. Bunlar yalnızca işletmenin gerçekten uyguladığı süreçlerse kullanılmalı.
5. **Hizmetleri ayrı kartlarla sunma:** Her kartta tek bir hizmet, kısa açıklama ve ayrıntıya geçiş bulunuyor. Bağcılar sitesinde sadece işletmenin onayladığı hizmetler listelenmeli.
6. **İş adımlarını açıklama:** Sorunu ve ilçeyi paylaşma, kapsamı görüşme, ücretin netleşmesi gibi adımlar müşterinin ne bekleyeceğini anlatıyor. Gerçek iş akışı doğrulanmadan kesin süreç veya sonuç vaadi verilmemeli.
7. **Hizmet bölgelerini görünür kılma:** Ayrı bir bölge alanı, ziyaretçinin kendi ilçesini hızlıca bulmasına yardım ediyor. Bizim listemiz planla onaylanan Bağcılar, Bahçelievler, Güngören, Esenler, Başakşehir, Gaziosmanpaşa, Kirazlı ve Demirkapı ile sınırlı tutulmalı.
8. **İletişim sayfasında seçenekleri gruplama:** Telefon, WhatsApp, e-posta ve çalışma bilgileri ayrı bloklarda sunuluyor. Bizim kapsamımızda telefon öncelikli; WhatsApp, e-posta, adres ve saatler ancak işletme onaylarsa eklenmeli.
9. **Tekrarlanan ama ölçülü CTA:** Hizmet kartlarından ve önemli içerik bölümlerinden sonra iletişim çağrısı bulunuyor. Birincil eylem net kalmalı; her bölümde farklı ve rekabet eden düğmeler kullanılmamalı.
10. **Uzun içerikte yardımcı bölümler:** Sık sorular ve faydalı yazılar, gerçek sorulara yanıt verebildiğinde değerlidir. Başlangıç sitesinde içerik kalabalığı yaratmadan, doğrulanmış birkaç soru ile sınırlı tutulabilir.

## Bağcılar sitesi için tasarım kararı

- Referanstaki canlı mavi yerine `plan.md` içindeki lacivert `#123047`, teal `#0F766E`, beyaz ve açık teal `#E8F5F3` paleti korunsun.
- 30–60 yaş kitlesi için büyük ve belirgin başlıklar, rahat satır aralığı, yüksek kontrast, geniş dokunma alanları ve doğrudan Türkçe kullanılsın. Menü kısa, telefon/iletişim çağrısı kolay bulunur olsun.
- Referanstaki geniş içerik ağacı yerine planlanan üç sayfa kullanılsın: Ana Sayfa, Hizmetler ve İletişim.
- Ana sayfada büyük yerel başlık, tek bir güçlü iletişim çağrısı, hizmet özeti, onaylı bölgeler ve kısa iletişim adımları önceliklendirilsin.
- Hizmet sayfasındaki kartlar kısa açıklama ve kapsam bilgisi taşısın. Hizmet adı, yöntem, fiyat, garanti, acil servis veya varış süresi işletme tarafından doğrulanmadan kesin iddia olarak yayımlanmasın.
- İletişim sayfasında gerçek telefon numarası gelene kadar sahte `tel:` bağlantısı kullanılmasın. WhatsApp, e-posta, çalışma saatleri ve fiziksel adres de doğrulama beklesin.
- Kendi fotoğrafı yoksa gerçek bir işi belgeliyormuş izlenimi veren fotoğraf kullanma; sade bir temsili görsel veya soyut grafik tercih et.

## Bu projede uygulanmış ve sonraki adım olabilecekler

- Mevcut HTML/CSS taslağı, lacivert-teal palet, büyük hero başlığı, belirgin iletişim bağlantısı, hizmet kartları ve onaylı bölge listesiyle bu yönelimin bir kısmını uygular.
- Taslak hizmet başlıkları ile telefon/çalışma saati bilgileri özellikle doğrulanmayı bekleyen içerik olarak işaretlidir.
- Görsel kaliteyi referansa yaklaştıracak en değerli sonraki girdi, işletmeden sağlanmış özgün bir iş fotoğrafı ve gerçek iletişim bilgileridir.

## İkinci referans: Reyhan Tesisat

Doğrudan incelenen sayfalar:

- https://reyhantesisat.com/
- https://reyhantesisat.com/hizmetlerimiz/
- https://reyhantesisat.com/iletisim/

### Bağcılar projesine uyarlanabilecek kalıplar

1. **Fotoğraflı, güçlü hero:** Ana sayfa hizmeti gerçek bir çalışma ortamı fotoğrafıyla gösteriyor; geniş, koyu görsel üzerinde büyük başlık ve kısa açıklama kullanıyor. Bizde de işletmenin kendi fotoğrafı varsa soyut hero kartının yerine kullanılabilir. Fotoğraf yoksa referans görselini almak yerine sade, temsili bir grafik kullan.
2. **Hizmet özelliğini kısa rozetlerle anlatma:** Hero görselinin yakınında birkaç kısa özellik/iş akışı işareti var. Bu yaklaşım hızlı taramayı kolaylaştırır; ancak “hızlı”, “kırmadan”, “kalıcı” gibi sonuç veya yöntem iddiaları işletme doğrulamadan kullanılmamalı.
3. **Hizmet başına görsel ve açıklama:** Hizmetler sayfası her işi görsel, kısa açıklama, taranabilir üç madde ve iletişim bağlantısıyla ayrı anlatıyor. Bu, hizmet adlarını arayan kullanıcının doğru bölüme gelmesini sağlar. Bizim sitede aynı yapı yalnızca onaylanmış hizmetler için kullanılmalı.
4. **Alternatif görsel düzeni:** Hizmet bloklarında görsel ve metin farklı taraflara alınarak uzun sayfa monotonluktan çıkarılıyor. Mobilde bu bloklar tek sütuna dönmeli; metin ve CTA görselden önce/sonra tutarlı sırada kalmalı.
5. **Gerçek iş galerisi:** Proje fotoğrafları hizmet kartlarına göre daha somut bir güven öğesi olabilir. Yalnızca işletmenin tamamladığı, paylaşma izni olan gerçek iş fotoğrafları kullanılmalı; stok/temsili görseller referans veya müşteri işi gibi sunulmamalı.
6. **İletişim bilgilerini tek yerde toplama:** Telefon, e-posta, hizmet bölgesi ve çalışma bilgileri ayrı etiketlerle gruplanıyor. Bağcılar sitesinde telefon önce gelmeli; e-posta, saat, adres ve harita ancak işletme bu bilgileri doğrularsa eklenmeli.
7. **Mobilde sabit hızlı iletişim düğmeleri:** Ekranın altındaki telefon ve WhatsApp kısayolları iletişimi kolaylaştırabilir. Gerçek numara/WhatsApp onaylandıktan sonra, içerik ve erişilebilirliği kapatmayacak ölçüde sabit bir mobil CTA değerlendirilebilir.
8. **Hizmet sayfasından tekrar iletişime yönlendirme:** Hizmet açıklamalarının sonunda aynı iletişim hedefi kullanılıyor. Kullanıcı her hizmetin ardından sonraki adımı bulabilir; CTA metni ve hedefi tutarlı tutulmalı.

### Farklılaştırma ve doğrulama sınırları

- Reyhan Tesisat'ın koyu fotoğraf üstü tasarımı ve canlı mavi vurguları görsel referans olarak kalmalı; Bağcılar projesi kendi lacivert-teal paletini, logosunu, metnini ve bileşen düzenini korumalı.
- Karşılaştırılan sitedeki telefon, WhatsApp, çalışma saatleri, hizmet yöntemleri, deneyim, garanti ve sonuç ifadeleri Reyhan Tesisat'a aittir; Bağcılar işletmesi için kanıt veya içerik olarak kullanılamaz.
- Bağcılar planındaki üç sayfalı kapsam korunmalı. Çok sayıda ilçe/hizmet alt sayfası, sosyal hesap, iletişim kanalı veya sabit düğme eklemek için önce gerçek içerik ve işletme onayı gerekir.
- 30–60 yaş kitlesi için fotoğraf ve görsel güçlendirme, büyük başlıkları, rahat metin boyutunu, belirgin CTA'yı ve sade menüyü gölgelememeli.

## BagTesisat için önerilen sayfa yapısı

Site adı **BagTesisat** olarak kullanılacak. Kısa, kolay hatırlanan marka adı tüm sayfalardaki logo metni, sayfa başlığı ve altbilgide tutarlı olmalı.

### İlk sürümde

1. **Ana Sayfa (`index.html`)**
   - Bağcılar'ı öne çıkaran kısa ve büyük bir başlık.
   - Görünür `Hemen Ara` ve `WhatsApp` eylemleri; telefon numarası ve WhatsApp hesabı gelene kadar gerçek dış bağlantı eklenmemeli.
   - Onaylanmış hizmetlerden kısa bir özet.
   - Bağcılar ve planla onaylanan çevre bölgeler.
   - Müşterinin görüşmede paylaşacağı ilçe, sorun ve etkilenen alan hakkında kısa yönlendirme.
   - Gerçek fotoğraf ve referanslar hazırsa bunlardan birkaç örnek; değilse bu bölüm sonraya bırakılmalı.
2. **Hizmetler (`hizmetler.html`)**
   - İşletmenin paylaştığı mevcut hizmet listesi: tesisat işleri, su kaçağı tespit ve onarımı, montaj, banyo bakım/onarım işleri ve kat kaloriferi bakım/onarım işleri.
   - Her hizmet için kısa açıklama, neleri kapsadığı ve uygunluk hakkında nasıl bilgi alınacağı.
   - Hizmetler için doğru iletişim çağrısı.
   - En sık gelen sorular varsa sayfanın sonunda kısa bir SSS.
3. **İletişim (`iletisim.html`)**
   - Telefon ve WhatsApp bağlantıları numaralar doğrulanınca eklenecek.
   - Onaylı çalışma saatleri ve hizmet bölgeleri.
   - Müşterinin görüşme öncesi paylaşmasının yararlı olacağı bilgiler.
   - Fiziksel adres veya harita yalnızca müşteriler gerçekten iş yerine gelebiliyorsa.

### Gerçek içerik hazır olduğunda eklenebilecekler

4. **Hakkımızda ve çalışma yaklaşımımız**
   - İşletme sahibini/ekibi, gerçek deneyimi ve iş yapma yaklaşımını tanıtan kısa bir sayfa.
   - Sertifika, yıl, garanti, ekipman veya başarı iddiaları yalnızca belgeyle/işletme onayıyla.
   - İlk aşamada bu içerik, yeterli bilgi yoksa Ana Sayfa'da kısa bir bölüm olarak kalabilir.
5. **Projelerimiz / Referanslar**
   - İzin alınmış gerçek iş fotoğrafları.
   - Her örnekte işin genel türü ve yapılan işlem hakkında kısa, doğrulanabilir açıklama.
   - Müşteri adı, adresi veya tanımlayıcı ayrıntılar izinsiz paylaşılmamalı.
   - Birkaç nitelikli örnek yoksa ayrı sayfa açmak yerine bu sayfa ertelenmeli.
6. **Hizmet detayı sayfaları**
   - Yalnızca talebi yüksek ve işletmenin gerçekten sunduğu hizmetler için ayrı sayfa.
   - Kapsam, dahil olmayan işler, gerekirse fiyatı etkileyen unsurlar ve müşterinin hazırlayacağı bilgiler.
   - Birbirine çok benzeyen ilçe/hedef kelime sayfaları üretilmemeli.

**Önerilen sıra:** Önce üç temel sayfayı tamamla; telefon/WhatsApp ve gerçek hizmet listesini doğrula; ardından gerçek fotoğraf ve işletme bilgisi varsa Hakkımızda ile Projelerim sayfalarını ekle. SSS, Hizmetler sayfasında başlasın; düzenli ve doğru içerik üretilebilecek hale gelmeden ayrı bir blog açılmasın.

### CTA bağlantıları

- Görsel metinleri `Hemen Ara` ve `WhatsApp` olarak kullanılabilir.
- Telefon doğrulanana kadar `tel:` numarası, WhatsApp doğrulanana kadar `wa.me` adresi uydurulmamalı. HTML'de hedefler geçici/boş kalabilir; gerçek bilgiler gelince sayfalardaki bütün CTA'lar aynı doğrulanmış hedeflere bağlanmalı.
- Ana CTA telefon, ikincil seçenek WhatsApp olmalı; ikisi de kullanıcıya farklı veya karışık eylemler sunmamalı.
