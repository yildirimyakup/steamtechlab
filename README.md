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

## Yayın (kurulu)

- **Canlı site:** <https://steamtechlab.com> (`www` otomatik yönlenir, HTTPS zorunlu)
- **Kod deposu:** <https://github.com/yildirimyakup/steamtechlab>
- **Barındırma:** GitHub Pages (ücretsiz). `main` dalına her `git push` sonrası `.github/workflows/deploy.yml`
  siteyi 1–2 dakikada yeniden derleyip yayınlar. Durum: depo → **Actions** sekmesi.
- **Alan adı ve DNS:** Cloudflare (steamtechlab.com). Kayıtlar: kök alan adı için GitHub Pages'in 4 A kaydı
  (185.199.108–111.153), `www` için `yildirimyakup.github.io` CNAME. Kayıtlar **DNS only** (gri bulut) kalmalı;
  turuncuya (proxy) çevrilirse GitHub'ın HTTPS sertifikası yenilenemez.
- `public/CNAME` dosyası silinmemeli.

Güncelleme akışı:

```bash
cd web
npm run dev                      # değişikliği yerelde gör
git add -A && git commit -m "Duyuru: ..." && git push   # yayına al
```

Dosyaları doğrudan GitHub web arayüzünden düzenleyip kaydetmek de yayını tetikler.

### Ziyaretçi istatistiği (isteğe bağlı)

Cloudflare → **Analytics & Logs → Web Analytics → Add a site** → `steamtechlab.com`, "manual / JS snippet"
seçeneğindeki `token` değerini `src/config/site.ts` → `analitikToken` alanına yazın. Çerez kullanmaz.
Kitapçık indirmeleri `/indir/...` sayfa görüntülemeleri olarak sayılır.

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
