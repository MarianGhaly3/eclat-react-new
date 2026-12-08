// Product-Related: "More to try on"
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { useProducts } from '../../context/ProductsContext'

export default function ProductRelated({ product, category }) {
  const { products } = useProducts()
  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.tryOn)).slice(0, 4)

  return (
    <section className="sec-sm mt-8 md:mt-14">
      <div className="sec-head rv">
        <div><span className="eyebrow">You may also like</span><h2 className="h2 mt-2.5">More to <em>try on</em></h2></div>
        <Link className="link-more" to={`/category/${category.id}`}>All {category.name.toLowerCase()} <i className="fa-solid fa-arrow-right" /></Link>
      </div>
      <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {related.map((item) => <ProductCard key={item.id} product={item} />)}
      </div>
    </section>
  )
}
