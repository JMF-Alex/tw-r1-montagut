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

export const specs = [
  { label: 'Driver size', value: '40 mm dynamic' },
  { label: 'Frequency response', value: '4 Hz – 40 kHz' },
  { label: 'Noise cancellation', value: 'Adaptive hybrid ANC' },
  { label: 'Battery life', value: 'Up to 40 hours' },
  { label: 'Charging', value: 'USB-C, 10 min = 5 hours' },
  { label: 'Connectivity', value: 'Bluetooth 5.3, 3.5 mm cable' },
  { label: 'Weight', value: '255 g' },
]

export const reviews = [
  {
    id: 1,
    author: 'Maria G.',
    rating: 5,
    text: 'The noise cancellation is outstanding. I use them every day on the train and the battery lasts all week.',
  },
  {
    id: 2,
    author: 'David L.',
    rating: 4,
    text: 'Great sound and very comfortable. The case could be a bit smaller, but the quality is excellent for the price.',
  },
  {
    id: 3,
    author: 'Sofia R.',
    rating: 5,
    text: 'Fast charging saved me more than once. Bluetooth pairing is instant and the microphone is crystal clear.',
  },
]
