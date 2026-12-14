import { useEffect, useState } from 'react';
import { EMPTY_BOOK, STATUSES } from '../interfaces/book.js';
import StarRating from './StarRating.jsx';

/**
 * Hem EKLEME hem GÜNCELLEME için kullanılan form.
 * editingBook doluysa güncelleme modunda çalışır.
 */
export default function BookForm({ editingBook, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_BOOK);
  const [error, setError] = useState('');

  useEffect(() => {
    setForm(editingBook ? { ...editingBook } : EMPTY_BOOK);
    setError('');
  }, [editingBook]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Kitap adı boş bırakılamaz.');
      return;
    }
    onSubmit({ ...form, title: form.title.trim(), author: form.author.trim() });
    if (!editingBook) setForm(EMPTY_BOOK);
    setError('');
  };

  const input =
    'w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-orange-800 focus:outline-none focus:ring-2 focus:ring-orange-800/20';

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200">
      <h2 className="mb-4 font-serif text-xl font-semibold text-orange-900">
        {editingBook ? 'Kitabı Düzenle' : 'Yeni Kitap Ekle'}
      </h2>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-stone-500">Kitap Adı *</label>
          <input className={input} value={form.title} onChange={update('title')} placeholder="Örn: Tutunamayanlar" />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-stone-500">Yazar</label>
          <input className={input} value={form.author} onChange={update('author')} placeholder="Örn: Oğuz Atay" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-500">Sayfa</label>
            <input type="number" min="0" className={input} value={form.pages} onChange={update('pages')} />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-stone-500">Durum</label>
            <select className={input} value={form.status} onChange={update('status')}>
              {Object.entries(STATUSES).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-stone-500">Puan</label>
          <StarRating value={Number(form.rating)} onChange={(r) => setForm({ ...form, rating: r })} />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-stone-500">Not</label>
          <textarea rows="2" className={input} value={form.note} onChange={update('note')} placeholder="Aklında kalanlar..." />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            className="flex-1 rounded-lg bg-orange-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-800"
          >
            {editingBook ? 'Güncelle' : 'Rafa Ekle'}
          </button>
          {editingBook && (
            <button
              type="button"
              onClick={onCancel}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-600 transition hover:bg-stone-100"
            >
              Vazgeç
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
