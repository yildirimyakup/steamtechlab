/**
 * SİTE AYARLARI — güncellemelerin büyük kısmı yalnızca bu dosyadan yapılır.
 * Boş bırakılan alanlar sitede otomatik olarak gizlenir.
 */
export const site = {
  kisaAd: 'STEAMTECH LAB',
  tamAd: 'Uzay Teknolojilerinde Model Tabanlı STEAM Uygulama Atölyesi',
  slogan: 'Tasarla. Test et. Geliştir. Fırlat.',
  aciklama:
    'Deprem bölgesindeki lise öğrencileri için uzay teknolojileri odaklı, model tabanlı STEAM bilim okulu. Düzce ve Ankara, 6–10 Eylül 2027.',

  /** Yayına alınan alan adı (sonunda / olmadan). Sitemap ve paylaşım kartları için gerekli. */
  url: 'https://steamtechlab.com',

  /**
   * TÜBİTAK destek durumu.
   * Proje destek kararı almadan TÜBİTAK logoları ve "desteklenmektedir" ibaresi GÖSTERİLMEZ.
   * Destek kararı sonrası: true yapın, proje numarasını yazın ve logoları public/logolar/ klasörüne koyun.
   */
  tubitak: {
    destekleniyor: false,
    projeNo: '',
    program: '4004 – Doğa Eğitimi ve Bilim Okulları Destekleme Programı',
    portal: 'https://4000.tubitak.gov.tr',
    programSayfasi: 'https://tubitak.gov.tr/tr/4004',
  },

  /** Yürütücü kurum (kurum logosu public/logolar/kurum.png olarak eklenebilir). */
  kurum: {
    ad: '',
    web: '',
  },

  tarihler: {
    baslangic: '2027-09-06T10:30:00+03:00',
    bitis: '2027-09-10T17:45:00+03:00',
    basvuruAcilis: '', // örn. '2027-07-01'
    basvuruKapanis: '', // örn. '2027-07-25'
    sonucIlani: '', // örn. '2027-08-05'
  },

  /** Başvuru formu bağlantısı (Google Forms vb.). Boşsa "Başvurular henüz açılmadı" görünür. */
  basvuruFormu: {
    ogrenci: '',
    ogretmen: '',
  },

  iletisim: {
    eposta: '', // örn. 'iletisim@steamtechlab.com'
    adres: 'Düzce',
  },

  sosyal: {
    instagram: '',
    youtube: '',
    x: '',
    facebook: '',
  },

  /** Cloudflare Web Analytics belirteci (çerezsiz ziyaretçi sayımı). Boşsa sayaç eklenmez. */
  analitikToken: '',
} as const;

export const nav = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hakkinda/', label: 'Proje' },
  { href: '/program/', label: 'Program' },
  { href: '/atolyeler/', label: 'Atölyeler' },
  { href: '/ekip/', label: 'Ekip' },
  { href: '/duyurular/', label: 'Duyurular' },
  { href: '/galeri/', label: 'Galeri' },
  { href: '/kaynaklar/', label: 'Kaynaklar' },
  { href: '/basvuru/', label: 'Başvuru', vurgu: true },
] as const;
