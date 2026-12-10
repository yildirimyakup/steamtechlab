export type Oturum = {
  saat: string;
  baslik: string;
  kisi?: string;
  tur?: 'atolye' | 'saha' | 'gezi' | 'gozlem' | 'tören' | 'olcme' | 'mola';
  no?: number;
};

export type Gun = {
  gun: number;
  tarih: string;
  haftaGunu: string;
  yer: string;
  tema: string;
  ozet: string;
  oturumlar: Oturum[];
};

export const program: Gun[] = [
  {
    gun: 1,
    tarih: '6 Eylül 2027',
    haftaGunu: 'Pazartesi',
    yer: 'Düzce Üniversitesi',
    tema: 'Kalkış Hazırlığı',
    ozet: 'Tanışma, ekiplerin kurulması ve dijital tasarım araçlarıyla ilk modeller.',
    oturumlar: [
      { saat: '10.30', baslik: 'Açılış: “Notalardan Yıldızlara” dinletisi ve proje tanıtımı', kisi: 'Caner Özkan', tur: 'tören', no: 1 },
      { saat: '11.30', baslik: 'Buz kırma ve yaratıcı drama', kisi: 'Dr. Hüseyin Kaba', tur: 'atolye', no: 2 },
      { saat: '12.30', baslik: 'Öğle yemeği', tur: 'mola' },
      { saat: '13.30', baslik: 'Ön testler', kisi: 'Doç. Dr. Derya Çobanoğlu Aktan', tur: 'olcme' },
      { saat: '14.45', baslik: '3B tasarım yazılımlarının kurulumu ve tanıtımı', kisi: 'Doç. Dr. Enes Aslan, Yakup Yıldırım', tur: 'atolye', no: 3 },
      { saat: '16.00', baslik: 'Tinkercad ile ilk üç boyutlu model', kisi: 'Doç. Dr. Enes Aslan, Yakup Yıldırım', tur: 'atolye', no: 4 },
      { saat: '17.30', baslik: 'Günün yansıtıcı günlüğü', tur: 'olcme' },
    ],
  },
  {
    gun: 2,
    tarih: '7 Eylül 2027',
    haftaGunu: 'Salı',
    yer: 'Düzce Üniversitesi',
    tema: 'Dijital Atölye',
    ozet: 'Eklemeli imalat, burun konisi üretimi ve OpenRocket ile sanal uçuşlar.',
    oturumlar: [
      { saat: '09.00', baslik: 'Eklemeli imalat ve 3B baskı uygulamaları', kisi: 'Doç. Dr. Enes Aslan, Yakup Yıldırım', tur: 'atolye', no: 5 },
      { saat: '10.45', baslik: 'Roket burun konisinin tasarımı ve baskısı', kisi: 'Doç. Dr. Enes Aslan, Yakup Yıldırım', tur: 'atolye', no: 6 },
      { saat: '12.30', baslik: 'Öğle yemeği', tur: 'mola' },
      { saat: '13.30', baslik: 'OpenRocket’e giriş', kisi: 'Emre Özdemir, Yakup Yıldırım', tur: 'atolye', no: 7 },
      { saat: '14.45', baslik: 'OpenRocket ile roket simülasyonu', kisi: 'Emre Özdemir, Yakup Yıldırım', tur: 'atolye', no: 8 },
      { saat: '16.45', baslik: 'Günün yansıtıcı günlüğü', tur: 'olcme' },
    ],
  },
  {
    gun: 3,
    tarih: '8 Eylül 2027',
    haftaGunu: 'Çarşamba',
    yer: 'Düzce Üniversitesi ve uçuş sahası',
    tema: 'Fırlatma Günü',
    ozet: 'Model roketler üretilir, değerlendirilir, revize edilir ve sahada uçurulur.',
    oturumlar: [
      { saat: '09.00', baslik: 'Kâğıttan model roket tasarımı ve üretimi', kisi: 'Emre Özdemir', tur: 'atolye', no: 9 },
      { saat: '10.45', baslik: 'Roket modellerini değerlendirme ve revize etme', kisi: 'Emre Özdemir', tur: 'atolye' },
      { saat: '12.30', baslik: 'Öğle yemeği', tur: 'mola' },
      { saat: '13.30', baslik: 'Sahaya geçiş ve güvenlik brifingi', tur: 'saha' },
      { saat: '14.00', baslik: 'Saha çalışması: model roket uçuşları', kisi: 'Emre Özdemir', tur: 'saha', no: 10 },
      { saat: '16.30', baslik: 'Günün yansıtıcı günlüğü', tur: 'olcme' },
    ],
  },
  {
    gun: 4,
    tarih: '9 Eylül 2027',
    haftaGunu: 'Perşembe',
    yer: 'TÜRKSAT ve Ankara Üniversitesi',
    tema: 'Yörünge ve Gökyüzü',
    ozet: 'Uydu teknolojilerini yerinde inceleme ve rasathanede gece gözlemi.',
    oturumlar: [
      { saat: '07.30', baslik: 'Ankara’ya yolculuk', tur: 'gezi' },
      { saat: '12.30', baslik: 'TÜRKSAT teknik gezisi', kisi: 'Doç. Dr. Murat Bulut ve TÜRKSAT uzmanları', tur: 'gezi', no: 11 },
      { saat: '14.45', baslik: 'Seminer: Uydular ve uzay yolculuğumuz', kisi: 'Doç. Dr. Murat Bulut ve TÜRKSAT uzmanları', tur: 'atolye', no: 12 },
      { saat: '20.30', baslik: 'Kreiken Rasathanesi’nde gökyüzü gözlemi', kisi: 'Dr. Azad Kırtay ve rasathane uzmanları', tur: 'gozlem', no: 13 },
      { saat: '22.15', baslik: 'Günün yansıtıcı günlüğü', tur: 'olcme' },
    ],
  },
  {
    gun: 5,
    tarih: '10 Eylül 2027',
    haftaGunu: 'Cuma',
    yer: 'Bilkent Üniversitesi',
    tema: 'Rover Görevi',
    ozet: 'Sensörler, motor sürücüler ve kodla gezegen keşif aracı; ardından fikirden projeye.',
    oturumlar: [
      { saat: '09.00', baslik: 'Rover’a engel algılama sensörü entegrasyonu', kisi: 'Doç. Dr. Onur Özcan', tur: 'atolye', no: 14 },
      { saat: '10.45', baslik: 'Ortam izleme istasyonu kurulumu', kisi: 'Doç. Dr. Onur Özcan', tur: 'atolye', no: 15 },
      { saat: '12.30', baslik: 'Öğle yemeği', tur: 'mola' },
      { saat: '13.30', baslik: 'DC motor ve motor sürücü devresi', kisi: 'Doç. Dr. Onur Özcan', tur: 'atolye', no: 16 },
      { saat: '15.00', baslik: 'Çalıştay: Geleceğin uzay teknolojileri — fikirden projeye', kisi: 'Dr. Öğr. Üyesi Mustafa Bahadır Aktan', tur: 'atolye', no: 17 },
      { saat: '16.00', baslik: 'Son testler ve günlükler', tur: 'olcme' },
      { saat: '17.00', baslik: 'Kapanış ve sertifika töreni', kisi: 'Proje ekibi', tur: 'tören', no: 18 },
    ],
  },
];

export const etkinlikSayisi = program.flatMap((g) => g.oturumlar).filter((o) => o.no).length;
