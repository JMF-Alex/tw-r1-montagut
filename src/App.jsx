import Header from './components/Header'
import Gallery from './components/Gallery'
import ProductInfo from './components/ProductInfo'
import Specs from './components/Specs'
import Reviews from './components/Reviews'
import { images, product, specs, reviews } from './data/product'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header />
      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Gallery images={images} />
          <ProductInfo product={product} />
        </div>
        <Specs specs={specs} />
        <Reviews reviews={reviews} />
      </main>
    </div>
  )
}
