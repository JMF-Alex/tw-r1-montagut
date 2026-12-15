export default function Reviews({ reviews }) {
  return (
    <section aria-labelledby="reviews-title">
      <h2 id="reviews-title" className="mb-4 text-2xl font-bold">
        Customer reviews
      </h2>
      <ul className="grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <li
            key={review.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:shadow-md"
          >
            <p className="text-amber-400" role="img" aria-label={`${review.rating} out of 5 stars`}>
              {'★'.repeat(review.rating)}
              <span className="text-slate-300">{'★'.repeat(5 - review.rating)}</span>
            </p>
            <blockquote className="flex-1 text-slate-600">“{review.text}”</blockquote>
            <p className="font-semibold">{review.author}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
