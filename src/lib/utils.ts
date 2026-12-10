import { getCollection } from 'astro:content';

export const trTarih = (d: Date | string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  new Intl.DateTimeFormat('tr-TR', { timeZone: 'Europe/Istanbul', ...opts }).format(new Date(d));

/** Yayındaki duyurular: taslaklar hariç, sabitlenenler önde, yeniden eskiye. */
export async function duyurulariGetir() {
  const all = await getCollection('duyurular', ({ data }) => !data.taslak);
  return all.sort((a, b) => Number(b.data.sabit) - Number(a.data.sabit) || b.data.tarih.getTime() - a.data.tarih.getTime());
}

export const basHarfler = (ad: string) =>
  ad
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toLocaleUpperCase('tr-TR');
