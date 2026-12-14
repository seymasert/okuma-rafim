export default function StatsBar({ books }) {
  const done = books.filter((b) => b.status === 'okundu');
  const stats = [
    { label: 'Toplam Kitap', value: books.length },
    { label: 'Okunuyor', value: books.filter((b) => b.status === 'okunuyor').length },
    { label: 'Okundu', value: done.length },
    { label: 'Okunan Sayfa', value: done.reduce((sum, b) => sum + (Number(b.pages) || 0), 0) },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur">
          <div className="text-2xl font-bold text-white">{s.value}</div>
          <div className="text-xs text-orange-100">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
