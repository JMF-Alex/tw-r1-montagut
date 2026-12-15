import front from '../assets/images/front.svg'
import side from '../assets/images/side.svg'
import folded from '../assets/images/folded.svg'
import carryCase from '../assets/images/case.svg'

export const images = [
  { src: front, alt: 'Aurora X1 headphones, front view' },
  { src: side, alt: 'Aurora X1 headphones, side view' },
  { src: folded, alt: 'Aurora X1 headphones, folded' },
  { src: carryCase, alt: 'Aurora X1 headphones in carry case' },
]

export const product = {
  name: 'Aurora X1 Wireless Headphones',
  price: 249.99,
  rating: 4.5,
  reviewCount: 128,
  description:
    'Over-ear wireless headphones with adaptive active noise cancellation, 40-hour battery life and studio-tuned 40 mm drivers. Fast charging gives you 5 hours of playback from a 10-minute charge.',
  colors: [
    { name: 'Midnight Black', swatch: 'bg-slate-900' },
    { name: 'Arctic White', swatch: 'bg-slate-100' },
    { name: 'Ocean Blue', swatch: 'bg-blue-600' },
  ],
}
