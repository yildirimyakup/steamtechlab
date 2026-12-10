/**
 * Proje ekibi. Fotoğraf eklemek için görseli public/ekip/ klasörüne koyup `foto` alanına
 * dosya adını yazın (örn. 'aysegul-yazan.jpg'). Foto yoksa baş harfler gösterilir.
 */
export type Uye = { ad: string; unvan?: string; kurum?: string; rol: string; foto?: string };

export const ekip: { grup: string; uyeler: Uye[] }[] = [
  {
    grup: 'Yürütücü',
    uyeler: [
      { ad: 'Ayşegül Yazan', unvan: 'Dr.', rol: 'Proje yürütücüsü · Model tabanlı öğrenme' },
    ],
  },
  {
    grup: 'Uzmanlar',
    uyeler: [
      { ad: 'Derya Çobanoğlu Aktan', unvan: 'Doç. Dr.', kurum: 'Hacettepe Üniversitesi', rol: 'Ölçme ve değerlendirme' },
      { ad: 'Mustafa Bahadır Aktan', unvan: 'Dr. Öğr. Üyesi', kurum: 'Hacettepe Üniversitesi', rol: 'Fen eğitimi · Modelleme' },
      { ad: 'Murat Bulut', unvan: 'Doç. Dr.', kurum: 'Düzce Üniversitesi', rol: 'Uydu yapıları ve uzay sistemleri' },
      { ad: 'Güzin Erci', rol: 'Okul ve katılımcı koordinasyonu' },
    ],
  },
  {
    grup: 'Eğitmenler',
    uyeler: [
      { ad: 'Onur Özcan', unvan: 'Doç. Dr.', kurum: 'Bilkent Üniversitesi', rol: 'Robotik · Rover atölyeleri' },
      { ad: 'Enes Aslan', unvan: 'Doç. Dr.', kurum: 'Düzce Üniversitesi', rol: '3B modelleme ve eklemeli imalat' },
      { ad: 'Azad Kırtay', unvan: 'Dr.', rol: 'Astronomi · Gökyüzü gözlemi' },
      { ad: 'Emre Özdemir', rol: 'Model roketçilik ve simülasyon' },
      { ad: 'Hüseyin Kaba', unvan: 'Dr.', rol: 'Yaratıcı drama' },
      { ad: 'Yakup Yıldırım', rol: 'Öğretim teknolojileri · 3B tasarım' },
      { ad: 'Caner Özkan', rol: 'Açılış dinletisi' },
    ],
  },
  {
    grup: 'Rehberler ve Destek',
    uyeler: [
      { ad: 'Ali Kemal Ardıç', rol: 'Ulaşım, lojistik ve kurumsal iletişim' },
      { ad: 'Selçuk Meral', rol: 'Konaklama organizasyonu' },
      { ad: 'Ayşe Nurdağ', rol: 'Hukuki süreçler ve katılımcı takibi' },
      { ad: 'Sinem Yılmaz', rol: 'Görsel belgeleme' },
      { ad: 'Hasan Hüseyin Yılmaz', unvan: 'Dr.', rol: 'Proje hekimi' },
    ],
  },
];
