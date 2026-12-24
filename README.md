# BağTesisat

Bağcılar ve çevresinde sunulan tesisat hizmetleri için hazırlanmış, Türkçe ve mobil uyumlu bir web sitesi.

## Hizmetler

- Su kaçağı tespiti ve onarımı
- Sıhhi tesisat işleri
- Tesisat montajı
- Banyo bakım ve onarımı
- Kat kaloriferi bakım ve onarımı

## İletişim

Telefon: **0541 552 79 52**

Site üzerinden telefonla aranabilir veya WhatsApp'ta hazır mesaj içeren bir sohbet açılabilir. WhatsApp mesajı kullanıcı tarafından gönderilir.

## Proje yapısı

- `index.html` — Ana sayfa
- `hizmetler.html` — Hizmetler
- `iletisim.html` — İletişim
- `bagcilar-su-kacagi-tespiti.html` — Bağcılar su kaçağı tespiti sayfası
- `gungoren-`, `mahmutbey-`, `kirazli-`, `demirkapi-`, `gunesli-su-kacagi-tespiti.html` — Bölge sayfaları; yeni sayfa eklerken `sitemap.xml` ve bölge listelerini de güncelleyin
- `styles.css` — Ortak ve mobil uyumlu stiller
- `assets/` — Site görselleri

## Yerel çalıştırma

Sayfaları yerelde görüntülemek için uzantısız adresleri karşılık gelen `.html` dosyalarına yönlendirebilen bir statik sunucu kullanın. Dosyaya çift tıklayarak açıldığında uzantısız bağlantılar çalışmaz. Yayında GitHub Pages bu adresleri `.html` dosyalarından sunar; yeni linkleri de uzantısız yazın. Derleme gerekmez.

## Yayınlama

Site, statik dosya barındıran bir hizmette yayınlanabilir. HTML dosyalarını, `styles.css` dosyasını ve kullanılan `assets/` görsellerini aynı klasör yapısıyla yükleyin.

## İçerik güncelleme

Metinler ilgili HTML dosyalarından, görünüm ise `styles.css` üzerinden düzenlenebilir. Telefon veya WhatsApp numarası değişirse bağlantılar tüm sayfalarda güncellenmelidir.