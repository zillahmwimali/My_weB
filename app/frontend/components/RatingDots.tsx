// A rating shown as five small ink dots instead of stars.
export default function RatingDots({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <span role="img" aria-label={`${rating} out of ${max}`} className="inline-flex gap-1 align-middle">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={`size-2 rounded-full ${i < rating ? 'bg-plum' : 'border border-plum/40'}`}
        />
      ))}
    </span>
  )
}
