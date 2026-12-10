/** Atölye modülleri. `ikon` değeri components/Icon.astro içindeki çizimlerden biridir. */
export const atolyeler = [
  {
    id: '3b',
    ikon: 'cube',
    baslik: '3B Tasarım ve Üretim',
    kisa: 'Fikrini ekranda çiz, yazıcıdan eline al.',
    detay:
      'Tinkercad ile parça tasarımı, 3B tarama ve dilimleme. Takımlar kendi roket burun konilerini tasarlar, basar, ölçer ve gerekirse yeniden tasarlar.',
    araclar: ['Tinkercad', '3B tarayıcı', 'Dilimleyici', 'FDM yazıcı'],
    gun: [1, 2],
  },
  {
    id: 'simulasyon',
    ikon: 'chart',
    baslik: 'Dijital Roket Simülasyonu',
    kisa: 'Uçurmadan önce bilgisayarda uçur.',
    detay:
      'OpenRocket ile ağırlık merkezi, basınç merkezi ve kararlılık kavramları üzerinden roket tasarlanır; simülasyon verisine göre gövde ve kanatçıklar iyileştirilir.',
    araclar: ['OpenRocket', 'Uçuş verisi grafikleri'],
    gun: [2],
  },
  {
    id: 'roket',
    ikon: 'rocket',
    baslik: 'Model Roketçilik',
    kisa: 'Kâğıttan gövde, gerçek fırlatma.',
    detay:
      'Teoriden montaja: takımlar model roketlerini üretir, uçuş öncesi kontrolleri yapar ve güvenlik kuralları altında sahada fırlatır. Uçuş gözlemleri bir sonraki tasarımın girdisi olur.',
    araclar: ['Model roket kitleri', 'Fırlatma rampası', 'Güvenlik protokolü'],
    gun: [3],
  },
  {
    id: 'uydu',
    ikon: 'satellite',
    baslik: 'Uydu Teknolojileri',
    kisa: 'Yer istasyonundan yörüngeye bakış.',
    detay:
      'TÜRKSAT tesislerinde uydu alt sistemleri, yer istasyonu ve haberleşme zinciri yerinde incelenir. Öğrenciler gördükleri bileşenleri bir görev raporunda açıklar.',
    araclar: ['Teknik gezi', 'Uzman semineri', 'Görev raporu'],
    gun: [4],
  },
  {
    id: 'gozlem',
    ikon: 'telescope',
    baslik: 'Gökyüzü Gözlemi',
    kisa: 'Teleskobu kur, gökyüzünü oku.',
    detay:
      'Ankara Üniversitesi Kreiken Rasathanesi’nde teleskop kurulumu ve kullanımı; gezegenler, yıldızlar ve takımyıldızlarla gece gözlemi.',
    araclar: ['Teleskop', 'Gökyüzü haritası'],
    gun: [4],
  },
  {
    id: 'rover',
    ikon: 'rover',
    baslik: 'Rover, Elektronik ve Kodlama',
    kisa: 'Sensör + motor + kod = keşif aracı.',
    detay:
      'Bilkent Üniversitesi laboratuvarlarında mikrodenetleyici, mesafe sensörü ve motor sürücüyle rover prototipi; hareket ve engel testlerine göre kod ve donanım güncellenir.',
    araclar: ['Mikrodenetleyici', 'Mesafe sensörü', 'Motor sürücü', 'Ortam sensörleri'],
    gun: [5],
  },
] as const;

/** GEM döngüsü: tüm atölyelerin ortak öğrenme omurgası */
export const gem = [
  {
    harf: 'G',
    ad: 'Oluştur',
    en: 'Generate',
    metin: 'Takım, problemi anlamak için ilk modelini kurar: bir çizim, bir 3B parça, bir simülasyon ya da bir devre.',
  },
  {
    harf: 'E',
    ad: 'Değerlendir',
    en: 'Evaluate',
    metin: 'Model; ölçüm, simülasyon, uçuş ya da sensör verisiyle sınanır. Ne işe yaradı, ne yaramadı?',
  },
  {
    harf: 'M',
    ad: 'Revize Et',
    en: 'Modify',
    metin: 'Bulgulara göre model düzeltilir ve döngü yeniden başlar. Hata, tasarımın bir parçasıdır.',
  },
] as const;
