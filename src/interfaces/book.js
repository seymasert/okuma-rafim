/**
 * Kitap veri yapısı (interface)
 *
 * @typedef {Object} Book
 * @property {string} id         Benzersiz kimlik
 * @property {string} title      Kitap adı (zorunlu)
 * @property {string} author     Yazar
 * @property {number} pages      Sayfa sayısı
 * @property {'okunacak'|'okunuyor'|'okundu'} status  Okuma durumu
 * @property {number} rating     0-5 arası puan
 * @property {string} note       Kısa not
 * @property {string} createdAt  Eklenme tarihi (ISO)
 */

export const STATUSES = {
  okunacak: { label: 'Okunacak', badge: 'bg-sky-100 text-sky-800' },
  okunuyor: { label: 'Okunuyor', badge: 'bg-amber-100 text-amber-800' },
  okundu: { label: 'Okundu', badge: 'bg-emerald-100 text-emerald-800' },
};

export const EMPTY_BOOK = {
  title: '',
  author: '',
  pages: '',
  status: 'okunacak',
  rating: 0,
  note: '',
};

/** Formdan gelen veriden yeni bir Book nesnesi üretir */
export function createBook(data) {
  return {
    ...data,
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    pages: Number(data.pages) || 0,
    rating: Number(data.rating) || 0,
    createdAt: new Date().toISOString(),
  };
}

/** İlk açılışta gösterilecek örnek kitaplar */
export const SAMPLE_BOOKS = [
  {
    id: 'ornek-1',
    title: 'Kürk Mantolu Madonna',
    author: 'Sabahattin Ali',
    pages: 160,
    status: 'okundu',
    rating: 5,
    note: 'Raif Efendi karakteri çok etkileyici.',
    createdAt: '2026-11-20T10:00:00.000Z',
  },
  {
    id: 'ornek-2',
    title: 'Temiz Kod',
    author: 'Robert C. Martin',
    pages: 431,
    status: 'okunuyor',
    rating: 4,
    note: 'Fonksiyon isimlendirme bölümünü tekrar oku.',
    createdAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'ornek-3',
    title: 'Sapiens',
    author: 'Yuval Noah Harari',
    pages: 512,
    status: 'okunacak',
    rating: 0,
    note: '',
    createdAt: '2026-12-08T10:00:00.000Z',
  },
];
