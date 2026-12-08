// Cart-Recommended: "Complete your look" — popular try-on pieces that are not in the bag yet
import { useCart } from 'react-use-cart'
import ProductCard from '../../components/ProductCard'
import { useProducts } from '../../context/ProductsContext'

export default function CartRecommended() {
  const { products } = useProducts()
  const { items } = useCart()

  const inBag = new Set(items.map((item) => item.productId))
  const suggestions = products
    .filter((p) => p.tryOn && !inBag.has(p.id))
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 4)

  return (
    <section className="sec-sm mt-6 md:mt-10">
      <div className="sec-head rv">
        <div><span className="eyebrow">Pairs well with</span><h2 className="h2 mt-2.5">Complete your <em>look</em></h2></div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {suggestions.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
