import { useMemo, useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { SAMPLE_BOOKS, STATUSES, createBook } from '../interfaces/book.js';
import BookForm from '../components/BookForm.jsx';
import BookCard from '../components/BookCard.jsx';
import StatsBar from '../components/StatsBar.jsx';

export default function HomePage() {
  const [books, setBooks] = useLocalStorage('okuma-rafim-kitaplar', SAMPLE_BOOKS);
  const [editingBook, setEditingBook] = useState(null);
  const [filter, setFilter] = useState('hepsi');
  const [search, setSearch] = useState('');

  // EKLE + GÜNCELLE
  const handleSubmit = (data) => {
    if (editingBook) {
      setBooks(books.map((b) => (b.id === editingBook.id ? { ...b, ...data, pages: Number(data.pages) || 0 } : b)));
      setEditingBook(null);
    } else {
      setBooks([createBook(data), ...books]);
    }
  };

  // SİL
  const handleDelete = (book) => {
    if (window.confirm(`"${book.title}" rafından kaldırılsın mı?`)) {
      setBooks(books.filter((b) => b.id !== book.id));
      if (editingBook?.id === book.id) setEditingBook(null);
    }
  };

  // Hızlı durum güncelleme
  const handleStatusChange = (id, status) => {
    setBooks(books.map((b) => (b.id === id ? { ...b, status } : b)));
  };

  // LİSTELE (filtre + arama)
  const visibleBooks = useMemo(() => {
    const q = search.trim().toLocaleLowerCase('tr');
    return books.filter(
      (b) =>
        (filter === 'hepsi' || b.status === filter) &&
        (!q || b.title.toLocaleLowerCase('tr').includes(q) || b.author.toLocaleLowerCase('tr').includes(q))
    );
  }, [books, filter, search]);

  const tabs = [['hepsi', 'Hepsi'], ...Object.entries(STATUSES).map(([k, s]) => [k, s.label])];

  return (
    <div className="min-h-screen">
      <header className="bg-gradient-to-br from-orange-950 via-orange-900 to-amber-800 pb-10 pt-8 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="font-serif text-3xl font-bold sm:text-4xl">📚 Okuma Rafım</h1>
          <p className="mb-6 mt-1 text-orange-100">Okuduğun, okuyacağın ve okumakta olduğun kitapları tek rafta topla.</p>
          <StatsBar books={books} />
        </div>
      </header>

      <main className="mx-auto -mt-6 grid max-w-6xl gap-6 px-4 pb-12 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-4 lg:self-start">
          <BookForm editingBook={editingBook} onSubmit={handleSubmit} onCancel={() => setEditingBook(null)} />
        </aside>

        <section>
          <div className="mb-4 flex flex-col gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-stone-200 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-1">
              {tabs.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition ${
                    filter === key ? 'bg-orange-900 text-white' : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Kitap veya yazar ara..."
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm focus:border-orange-800 focus:outline-none sm:ml-auto sm:w-60"
            />
          </div>

          {visibleBooks.length === 0 ? (
            <div className="rounded-2xl border-2 border-dashed border-stone-300 p-10 text-center text-stone-500">
              {books.length === 0 ? 'Rafın boş. Soldaki formdan ilk kitabını ekle!' : 'Bu filtreye uyan kitap yok.'}
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {visibleBooks.map((book) => (
                <BookCard
                  key={book.id}
                  book={book}
                  isEditing={editingBook?.id === book.id}
                  onEdit={setEditingBook}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="pb-6 text-center text-xs text-stone-400">Okuma Rafım · React + Tailwind CSS · Şeyma Sert</footer>
    </div>
  );
}
