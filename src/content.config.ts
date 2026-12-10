import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * DUYURULAR: src/content/duyurular/ klasörüne yeni bir .md dosyası eklemek yeterlidir.
 * Dosya adı bağlantı olur (örn. basvurular-acildi.md → /duyurular/basvurular-acildi/).
 */
const duyurular = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/duyurular' }),
  schema: z.object({
    baslik: z.string(),
    tarih: z.coerce.date(),
    ozet: z.string(),
    kategori: z.enum(['Duyuru', 'Başvuru', 'Etkinlik', 'Haber', 'Basında']).default('Duyuru'),
    kapak: z.string().optional(),
    taslak: z.boolean().default(false),
    sabit: z.boolean().default(false),
  }),
});

export const collections = { duyurular };
