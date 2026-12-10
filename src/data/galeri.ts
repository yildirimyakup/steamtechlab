/**
 * GALERİ
 * 1) Fotoğrafları public/galeri/<album-id>/ klasörüne koyun (uzun kenar ~1600px, .webp/.jpg önerilir).
 * 2) Aşağıya albümü ve dosya adlarını ekleyin.
 * 3) Video için YouTube video kimliğini `videolar` listesine yazın (örn. 'dQw4w9WgXcQ').
 *
 * KVKK: Yalnızca veli/katılımcı görsel izni alınmış kişilerin fotoğraflarını yayımlayın.
 * İzin olmayan katılımcıların yüzleri bulanıklaştırılmalı veya kareden çıkarılmalıdır.
 */
export type Album = {
  id: string;
  baslik: string;
  tarih: string;
  aciklama?: string;
  fotograflar: { dosya: string; alt: string }[];
  videolar?: { youtube: string; baslik: string }[];
};

export const albumler: Album[] = [
  // Örnek:
  // {
  //   id: 'gun-1',
  //   baslik: '1. Gün · Kalkış Hazırlığı',
  //   tarih: '6 Eylül 2027',
  //   aciklama: 'Açılış, tanışma ve ilk 3B modeller.',
  //   fotograflar: [{ dosya: 'acilis-01.webp', alt: 'Açılış dinletisinden bir an' }],
  //   videolar: [{ youtube: 'VIDEO_KIMLIGI', baslik: '1. gün özeti' }],
  // },
];
