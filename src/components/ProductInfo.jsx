import { useState } from 'react'

function Stars({ rating }) {
  return (
    <div className="flex" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${rating >= n - 0.5 ? 'text-amber-400' : 'text-slate-300'}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6L10 15l-5.3 3 1.1-6L1.4 7.8l6-.8z" />
        </svg>
      ))}
    </div>
  )
}

export default function ProductInfo({ product }) {
  const [color, setColor] = useState(0)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{product.name}</h1>
        <div className="flex items-center gap-2">
          <Stars rating={product.rating} />
          <span className="text-sm text-slate-500">
            {product.rating} ({product.reviewCount} reviews)
          </span>
        </div>
        <p className="text-3xl font-semibold text-indigo-600">${product.price.toFixed(2)}</p>
      </div>

      <p className="leading-relaxed text-slate-600">{product.description}</p>

      <fieldset>
        <legend className="mb-3 text-sm font-semibold">
          Color: <span className="font-normal text-slate-600">{product.colors[color].name}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {product.colors.map((option, index) => (
            <button
              key={option.name}
              type="button"
              onClick={() => setColor(index)}
              aria-pressed={color === index}
              aria-label={option.name}
              className={`h-10 w-10 rounded-full border-2 border-slate-300 ring-offset-2 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${option.swatch} ${
                color === index ? 'ring-2 ring-indigo-600' : ''
              }`}
            />
          ))}
        </div>
      </fieldset>

      <button
        type="button"
        className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto"
      >
        Add to cart
      </button>
    </div>
  )
}
