import { STATUSES } from '../interfaces/book.js';
import StarRating from './StarRating.jsx';

export default function BookCard({ book, isEditing, onEdit, onDelete, onStatusChange }) {
  const status = STATUSES[book.status];

  return (
    <article
      className={`flex flex-col rounded-2xl bg-white p-4 shadow-sm ring-1 transition hover:shadow-md ${
        isEditing ? 'ring-2 ring-orange-800' : 'ring-stone-200'
      }`}
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h3 className="truncate font-serif text-lg font-semibold text-stone-900" title={book.title}>
            {book.title}
          </h3>
          <p className="truncate text-sm text-stone-500">{book.author || 'Yazar belirtilmedi'}</p>
        </div>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${status.badge}`}>{status.label}</span>
      </div>

      <div className="mb-2 flex items-center justify-between text-sm text-stone-500">
        <StarRating value={book.rating} size="text-base" />
        {book.pages > 0 && <span>{book.pages} sayfa</span>}
      </div>

      {book.note && <p className="mb-3 line-clamp-2 text-sm italic text-stone-600">“{book.note}”</p>}

      <div className="mt-auto flex items-center gap-2 border-t border-stone-100 pt-3">
        <select
          value={book.status}
          onChange={(e) => onStatusChange(book.id, e.target.value)}
          className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-xs"
          aria-label="Durumu değiştir"
        >
          {Object.entries(STATUSES).map(([key, s]) => (
            <option key={key} value={key}>
              {s.label}
            </option>
          ))}
        </select>
        <button onClick={() => onEdit(book)} className="ml-auto rounded-md px-3 py-1 text-xs font-semibold text-orange-900 hover:bg-orange-50">
          Düzenle
        </button>
        <button onClick={() => onDelete(book)} className="rounded-md px-3 py-1 text-xs font-semibold text-red-700 hover:bg-red-50">
          Sil
        </button>
      </div>
    </article>
  );
}
