/**
 * KAYNAKLAR
 * Proje çıktıları (PDF vb.) public/belgeler/ klasörüne konur ve `dosya` alanına adı yazılır.
 * Dosya henüz yoksa `dosya` boş bırakılır; kart "Yakında" olarak görünür.
 * İndirmeler /indir/<id>/ üzerinden yapılır, böylece ziyaretçi istatistiklerinde indirme sayısı izlenebilir.
 */
export const ciktilar = [
  {
    id: 'etkinlik-kitapcigi',
    baslik: 'Etkinlik Kitapçığı',
    aciklama: 'GEM döngüsüne göre hazırlanmış tüm atölye etkinlikleri, uygulama adımları ve düşük maliyetli alternatifler.',
    dosya: '', // örn. 'steamtech-lab-etkinlik-kitapcigi.pdf'
    ikon: 'book',
  },
  {
    id: 'ogretmen-rehberi',
    baslik: 'Öğretmen Rehberi',
    aciklama: 'Etkinlikleri kendi okulunda uygulamak isteyen öğretmenler için ders planları ve değerlendirme önerileri.',
    dosya: '',
    ikon: 'school',
  },
  {
    id: 'ogrenci-projeleri',
    baslik: 'Öğrenci Proje Fikirleri',
    aciklama: 'Son gün çalıştayında takımların geliştirdiği uzay teknolojisi proje fikirleri.',
    dosya: '',
    ikon: 'spark',
  },
  {
    id: 'e-brosur',
    baslik: 'Tanıtım Broşürü',
    aciklama: 'Projeyi tek sayfada anlatan elektronik broşür.',
    dosya: '',
    ikon: 'rocket',
  },
];

/** Atölyelerde kullanılan ücretsiz araçlar */
export const araclar = [
  { ad: 'Tinkercad', url: 'https://www.tinkercad.com/', not: 'Tarayıcıda 3B tasarım ve devre simülasyonu', ikon: 'cube' },
  { ad: 'OpenRocket', url: 'https://openrocket.info/', not: 'Açık kaynak model roket simülatörü', ikon: 'rocket' },
  { ad: 'Wokwi', url: 'https://wokwi.com/', not: 'Donanımsız mikrodenetleyici ve sensör simülasyonu', ikon: 'rover' },
  { ad: 'Arduino IDE', url: 'https://www.arduino.cc/en/software', not: 'Mikrodenetleyici programlama', ikon: 'chart' },
  { ad: 'Stellarium', url: 'https://stellarium.org/', not: 'Açık kaynak planetaryum ve gökyüzü haritası', ikon: 'telescope' },
  { ad: 'Ultimaker Cura', url: 'https://ultimaker.com/software/ultimaker-cura/', not: '3B baskı için dilimleyici', ikon: 'cube' },
];

/** Başvuru ve katılım belgeleri */
export const belgeler = [
  {
    ad: 'Veli muvafakatnamesi (TÜBİTAK örneği)',
    url: 'https://www.tubitak.gov.tr/sites/default/files/303/muvafakatname.docx',
  },
  { ad: 'TÜBİTAK 4004 program sayfası', url: 'https://tubitak.gov.tr/tr/4004' },
];
