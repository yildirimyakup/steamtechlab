# STEAMTECH LAB web sitesi

Proje sitesi, [Astro](https://astro.build) ile hazırlanmış **statik** bir sitedir. Sunucu, veritabanı veya
ücretli barındırma gerektirmez.

## Yerelde çalıştırma

```bash
cd web
npm install        # ilk seferde
npm run dev        # http://localhost:4321 adresinde canlı önizleme
npm run build      # yayına hazır çıktıyı dist/ klasörüne üretir
```

## İçeriği güncelleme (kod bilgisi gerekmez)

| Ne?                                 | Nerede?                                        |
| ----------------------------------- | ---------------------------------------------- |
| Tarihler, başvuru formu, e-posta, sosyal medya, TÜBİTAK durumu | `src/config/site.ts`                 |
| Duyuru eklemek                      | `src/content/duyurular/` içine yeni `.md` dosyası |
| Günlük program                      | `src/data/program.ts`                          |
| Atölyeler, GEM döngüsü              | `src/data/atolyeler.ts`                        |
| Ekip (fotoğraf: `public/ekip/`)     | `src/data/ekip.ts`                             |
| Paydaş kurumlar (logo: `public/logolar/`) | `src/data/paydaslar.ts`                  |
| Galeri (fotoğraf: `public/galeri/<album>/`) | `src/data/galeri.ts`                   |
| Kitapçık / PDF (dosya: `public/belgeler/`) | `src/data/kaynaklar.ts`                 |

**Duyuru şablonu** (`src/content/duyurular/ornek.md`):

```md
---
baslik: Başlık
tarih: 2027-07-01
ozet: Liste sayfasında görünecek tek cümlelik özet.
kategori: Duyuru   # Duyuru | Başvuru | Etkinlik | Haber | Basında
sabit: false       # true ise listenin en üstünde kalır
taslak: false      # true ise yayımlanmaz
---

Metin buraya. **Kalın**, [bağlantı](https://...), listeler kullanılabilir.
```

## Ücretsiz yayınlama: Cloudflare Pages (önerilen)

Cloudflare Pages ücretsizdir, trafik sınırı yoktur, HTTPS'yi otomatik açar ve çerezsiz ziyaretçi istatistiği
(Web Analytics) sunar. Proje önerisindeki "en az 1.000 ziyaretçi" hedefini raporlamak için bu sayılar kullanılabilir.

1. Bu `web` klasörünü bir GitHub deposuna yükleyin.
2. <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → depoyu seçin.
3. Build ayarları:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - (Depo kökü `web` değilse) Root directory: `web`
4. **Save and Deploy**. Site `https://<ad>.pages.dev` adresinde yayına girer. Bundan sonra GitHub'a gönderilen her
   değişiklik siteyi otomatik günceller.

### Alan adını bağlama

Pages projesi → **Custom domains** → **Set up a custom domain** → alan adını yazın.

- Alan adının DNS'i Cloudflare'deyse kayıt otomatik eklenir.
- Başka bir firmadaysa (ör. bir Türk alan adı firması) Cloudflare'in gösterdiği **CNAME** kaydını
  (`www` → `<ad>.pages.dev`) o firmanın DNS panelinden ekleyin. Kök alan adı (`ornek.org`) için en sorunsuz yol,
  alan adının ad sunucularını Cloudflare'e taşımaktır (ücretsiz).

Alan adı belli olunca şu iki yeri güncelleyin: `astro.config.mjs` → `site` ve `src/config/site.ts` → `url`
(ayrıca `public/robots.txt` içindeki Sitemap satırı).

### Ziyaretçi istatistiği

Cloudflare → **Analytics & Logs → Web Analytics** → siteyi ekleyin, verilen belirteci (token)
`src/config/site.ts` → `analitikToken` alanına yazın. Çerez kullanmaz, KVKK açısından uygundur.
Kitapçık indirmeleri `/indir/...` sayfa görüntülemeleri olarak bu panelde sayılır.

### Alternatif: GitHub Pages

Depo → **Settings → Pages → Source: GitHub Actions** → "Astro" iş akışı şablonunu seçin. Alan adı için aynı
sayfadan **Custom domain** girilir ve DNS'te `CNAME` kaydı `<kullanici>.github.io` adresine yönlendirilir.

## TÜBİTAK 4004 uyum kontrol listesi

Kaynak: 2026 4004 Çağrı Metni ve 4004 Görünürlük Rehberi.

- [ ] **Destek kararı gelmeden** TÜBİTAK logosu ve "desteklenmektedir" ibaresi kullanılmaz
      (`site.ts` → `tubitak.destekleniyor: false` iken site bunları otomatik gizler).
- [ ] Destek kararı sonrası: `destekleniyor: true`, `projeNo` doldurulur, logolar `public/logolar/` klasörüne
      eklenir (ayrıntı: `public/logolar/BENIOKU.txt`).
- [ ] Logolar TÜBİTAK'ın yayımladığı dosyalardan alınır; oran ve renkleri değiştirilmez. Sıra: TÜBİTAK → 4004 →
      Kurum → Proje. Kurum logoları ana logoların %80'ini geçmez (site bunu otomatik uygular).
- [ ] Tanıtım ve görsel materyaller (site dahil) **yayınlanmadan önce Destek Programları Müdürlüğü'nün onayı**
      alınır.
- [ ] Web sitesi tasarımı ve barındırma proje bütçesinden karşılanamaz; bu yüzden ücretsiz barındırma kullanılır.
- [ ] Resmî duyurular ayrıca TÜBİTAK Portalı'nda (<https://4000.tubitak.gov.tr>) yapılır; sitedeki duyurular
      bunu tamamlar.
- [ ] Proje sonrası yaygınlaştırma elektronik ortamda yapılır (kitapçık, video, duyurular → Kaynaklar ve Galeri).
- [ ] 18 yaş altı katılımcıların fotoğrafları yalnızca veli izniyle yayımlanır; katılımcı listeleri açık adla
      paylaşılmaz.
- [ ] KVKK metni (`/kvkk/`) yürütücü kurum adı ve e-posta ile doldurulup hukukçu tarafından gözden geçirilir.
