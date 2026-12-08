// Category-CompleteLook: "Pairs well with" — try-on pieces from the other categories
import ProductCard from '../../components/ProductCard'
import { useProducts } from '../../context/ProductsContext'

export default function CategoryCompleteLook({ categoryId }) {
  const { products } = useProducts()
  const pairs = products.filter((p) => p.category !== categoryId && p.tryOn).slice(0, 4)

  return (
    <section className="sec-sm">
      <div className="sec-head rv">
        <div><span className="eyebrow">Pairs well with</span><h2 className="h2 mt-2.5">Complete the <em>look</em></h2></div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {pairs.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  )
}
