**Language:** [English](README.md) · [Türkçe](README.tr.md)

# Demrivo Time Series

**Demrivo Time Series**, zaman, doğru anı yakalama ve yüksek riskli anlık kararlar etrafında tasarlanmış üç kompakt
Android arcade oyunu için bir stüdyo portfolyosudur. Bu depo, sitenin kendisini, yerelleştirilmiş ürün metinlerini ve
seçili tanıtım görsellerini içeren bağımsız herkese açık web sitesidir; oyun kaynak kodunu veya oynanış ekonomisi
yapılandırmasını içermez.

**Canlı web sitesi:** <https://muhammedesatdemir.github.io/time-series/>

## Oyunlar

| Oyun | Ürün özeti | Web sitesi | Gizlilik | Google Play |
| --- | --- | --- | --- | --- |
| **Time Market** | Kurmaca bir zamanlama arcade oyunu. Simüle edilmiş bir pozisyon açmak için basılı tutun, kapatmak için bırakın; kota tabanlı oturumlar veya süresiz piyasa koşusu arasında seçim yapın. Gerçek bir alım satım ürünü değildir ve gerçek para kullanılmaz. | [Oyun sayfası](https://muhammedesatdemir.github.io/time-series/tr/time-market/) | [Gizlilik politikası](https://muhammedesatdemir.github.io/time-series/tr/privacy/time-market/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.timemarket) |
| **Time Thief** | Dönen ibre hedefe girdiğinde dokunarak kasa kilitlerini açın ve koşunun kalan süresini koruyun. Seviye ilerlemesi, ileri seviye bir usta koşusu ve günlük meydan okuma içerir. | [Oyun sayfası](https://muhammedesatdemir.github.io/time-series/tr/time-thief/) | [Gizlilik politikası](https://muhammedesatdemir.github.io/time-series/tr/privacy/time-thief/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.timethief) |
| **Slow Dodge** | Enerji çekirdeğini dikey bir tehlike koridorunda sürükleyerek engellerden kaçırın. Kontrolü bırakmak aksiyonu yavaşlatır, ancak süreyi daha talepkâr hâle getirir. Seviye ilerlemesi veya sonsuz hayatta kalma modunda oynayın. | [Oyun sayfası](https://muhammedesatdemir.github.io/time-series/tr/slow-dodge/) | [Gizlilik politikası](https://muhammedesatdemir.github.io/time-series/tr/privacy/slow-dodge/) | [Google Play](https://play.google.com/store/apps/details?id=com.demrivo.slowdodge) |

Mağaza bağlantıları her Android uygulamasının kimliğinden türetilir. Listelemelerin görünürlüğü ülkeye, yayın kanalına ve
yayın durumuna göre değişebilir; bir listeyi tanıtmadan önce herkese açık erişilebilirliğini doğrulayın.

## Mimari ve mühendislik

Oyunlar, ayrı bir upstream monorepo içinde geliştirilir. Bu monorepodaki paylaşımlı paketler oyunlar arasında yeniden
kullanılabilir yetenekler sağlar; oyun paketleri veya bunların uygulama kaynak kodları bu web sitesi deposuna
kopyalanmamıştır.

- **`game-core`**, sabit zaman adımlı simülasyon döngüsünü ve paylaşımlı duraklatma/yaşam döngüsü koordinasyonunu sağlar.
  Simülasyon, ekran yenileme hızından bağımsız ilerleyerek oyun kurallarının farklı cihazlarda tutarlı kalmasını sağlar.
- **`time-bar`**, koşu saati durumunu ve bunun sunum sözleşmesini merkezileştirir.
- **`audio`**, Web Audio ile ses efektleri ve sentezlenmiş müzik üretir. Olaylar JavaScript zamanlayıcılarının
  hassasiyetine bağlı kalmak yerine `AudioContext` saati üzerinden planlanır; böylece ses efekti dosyalarının
  indirilmesine gerek kalmaz ve zamanlama sapması azalır. Gerçek duyulabilir gecikme, tarayıcıya ve cihazın ses
  tamponlarına bağlı olmaya devam eder.
- **`ads`**, gerektiğinde Google UMP izin toplama sürecini AdMob başlatma ve reklamları önceden yükleme adımlarından önce
  yürütür. Geçici başlatma veya ağ hataları temel oyun akışını engellemez; reklam işlemleri sınırlandırılmış artan
  bekleme süreleriyle yeniden denenir.
- **`wallet`**, ekonomi ayar değerlerini bu depoda açığa çıkarmadan yerel ilerlemeyi ve oyun içi envanteri yönetir.
- **`i18n`**, dil seçimini ve yerelleştirilmiş mesaj altyapısını sağlar.
- **`native-shell`**, Android kabuğuyla yaşam döngüsü, geri gezinme ve dokunsal geri bildirim gibi entegrasyonları sunar.

İşleme hattı, kısıtlı Android WebView'lar kadar yeni cihazlar için de ayarlanmıştır. Canvas arka plan çözünürlüğü,
donanım eşzamanlılığı ve bellek ipuçlarını kullanarak sınırlandırılmış bir DPR seçer (değer hiçbir zaman 2'yi aşmaz);
bu da giriş seviyesi cihazlarda piksel doldurma maliyetini azaltır. Time Market'te DOM tabanlı HUD güncellemeleri,
kare başına çalışan çizim yolundan ayrılmış ve saniyede 30 güncellemeyle sınırlandırılmıştır. Paylaşımlı simülasyon
sabit 60 Hz adımlarla çalışırken çizici, simülasyon adımları arasında bağımsız enterpolasyon yapabilir.

Upstream monoreponun doğrulama paketinde son bildirilen sonuç **907 başarılı otomatik testtir**. Bu testler ve kaynak
kodları, bağımsız web sitesi deposuna dahil değildir.

## SEO, GEO ve yerelleştirme

İngilizce içerik `/` altında sunulur; Türkçe, Almanca, İspanyolca ve Portekizce sürümler sırasıyla `/tr/`, `/de/`,
`/es/` ve `/pt/` yollarındadır. Yerelleştirilmiş sayfalar canonical ve `hreflang` ilişkilerini, Open Graph
metaverilerini ve yerelleştirilmiş ürün içeriğini barındırır. Her oyun-dil sayfası, görünür altı SSS ile birlikte
`VideoGame`, `SoftwareApplication` ve `FAQPage` JSON-LD verilerini yayımlar; oyun şemaları özellik grafiğine ve oyun
ekran görüntülerine de referans verir.

Statik çıktı; yerelleştirilmiş bir `sitemap.xml`, `robots.txt` içindeki tarayıcı yönergeleri, kısa bir `llms.txt` ve
daha kapsamlı, çok dilli bir `llms-full.txt` içerir. Bu keşfedilebilirlik sinyalleri, arama ve yanıt sistemlerinin ürün
bilgilerini yorumlamasını kolaylaştırır; ancak sıralama veya öneri yerleşimi garantisi vermez.

## Site mimarisi ve görsel varlık hattı

Astro, sayfaları statik HTML olarak üretir. Derleme süreci kendi kendine yeterlidir ve yalnızca bu depodaki
`assets-src/{time-thief,slow-dodge,time-market}/` tanıtım görsellerini kullanır; upstream `apps/` dizinlerine bağımlı
değildir. Her oyunun `assets-src/` klasöründe Play Store ikonu ve özellik grafiği kaynakları bulunur. Görsel
optimizasyon betiği `public/images/` altına 512×512 ikon WebP'leri, 1024×500 özellik grafiği WebP'leri ve Open Graph
PNG'leri üretir; optimize edilmiş, numaralandırılmış ve dile özgü oyun ekran görüntüleri WebP olarak
`public/screenshots/<game>/<lang>/` altında yayımlanır. Büyük ham ekran görüntüsü dosyalarının bulunduğu `gorseller/`
klasörü Git tarafından yok sayılır.
`public/images/` altındaki üretilen görseller, Astro önbelleği ve derleme çıktısı da yok sayılır; `assets-src/`
altındaki ikon ve özellik grafiği kaynakları sürüm kontrolünde tutulur.

Canonical URL'ler varsayılan olarak proje Pages adresini kullanır:
`https://muhammedesatdemir.github.io/time-series/`. Başka bir yerde barındırma için kaynak adresi ve temel yol
`SITE_ORIGIN` ve `BASE_PATH` değişkenleriyle değiştirilebilir.

## Yerel geliştirme

Node.js **22.23.4 veya üzerini** kullanın (GitHub Actions iş akışı güncel Node 22 sürümünü seçer).

```sh
npm ci
npm run dev
```

Astro projeyi yerel olarak sunar; terminalde yazdırılan URL'yi açın. Üretim kontrollerini çalıştırmak ve oluşturulan
statik siteyi incelemek için:

```sh
npm run build
npm run preview
```

Derleme, yerel kaynak görselleri optimize eder, `astro check` çalıştırır, yerelleştirilmiş sayfaları üretir ve ardından
rotaları, metaverileri, yapılandırılmış verileri, görsel referanslarını ve tarayıcı dosyalarını doğrular.

## GitHub Pages dağıtımı

İş akışı depo kök dizininden derleme yapar ve `dist/` içeriğini bir Pages yapıtı olarak yükler. Bağımsız depoda
**Settings → Pages → Build and deployment → GitHub Actions** seçeneğini etkinleştirin. `main` dalına gönderilen
değişiklikler ve elle başlatılan iş akışları dağıtımı çalıştırır; oyun kaynak kodlarının bulunduğu depolara ihtiyaç
duyulmaz.

Herkese açık yayından önce Google Play listelemelerinin hedef ülkelerde erişilebilir olduğunu doğrulayın ve her gizlilik
bildirimini ilgili Play Console Veri güvenliği beyanları, reklam yapılandırması ve yerel yasal gerekliliklerle
karşılaştırarak gözden geçirin. Gizlilik metni, uygulama davranışına dayalı bir taslaktır; hukuki danışmanlık değildir.
