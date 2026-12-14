export default function StarRating({ value, onChange, size = 'text-xl' }) {
  return (
    <div className="flex gap-0.5" aria-label={`Puan: ${value} / 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!onChange}
          onClick={() => onChange?.(star === value ? 0 : star)}
          className={`${size} leading-none ${star <= value ? 'text-amber-500' : 'text-stone-300'} ${
            onChange ? 'cursor-pointer hover:scale-110 transition' : 'cursor-default'
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
