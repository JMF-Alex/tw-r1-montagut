import { useState } from 'react'

export default function Gallery({ images }) {
  const [selected, setSelected] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      <img
        src={images[selected].src}
        alt={images[selected].alt}
        className="aspect-square w-full rounded-2xl border border-slate-200 object-cover"
      />
      <ul className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <li key={image.src}>
            <button
              type="button"
              onClick={() => setSelected(index)}
              aria-label={`Show image ${index + 1}`}
              aria-pressed={selected === index}
              className={`w-full overflow-hidden rounded-lg border-2 hover:border-indigo-400 transition duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                selected === index ? 'border-indigo-600' : 'border-transparent'
              }`}
            >
              <img src={image.src} alt="" className="aspect-square w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
