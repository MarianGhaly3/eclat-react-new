// Product-WearWith: three try-on pieces from other categories
import { Link } from 'react-router-dom'
import { useProducts } from '../../context/ProductsContext'
import { asset, money } from '../../utils/format'

export default function ProductWearWith({ product }) {
  const { products, getCategory } = useProducts()
  const pairs = products.filter((p) => p.category !== product.category && p.tryOn).slice(0, 3)
  if (!pairs.length) return null

  return (
    <div>
      <div className="opt-label">Wear it with</div>
      <div className="grid gap-2">
        {pairs.map((pair) => (
          <Link className="wear-row flex items-center gap-3.5" to={`/product/${pair.id}`} key={pair.id}>
            <img className="h-[72px] w-[72px] rounded-[14px] object-cover" src={asset(pair.image)} alt="" />
            <div className="min-w-0 flex-1">
              <strong className="block text-base font-semibold">{pair.name}</strong>
              <small className="text-sm text-muted">{money(pair.price)} · {getCategory(pair.category).shortName}</small>
            </div>
            <span className="link-more pr-3 text-sm">View <i className="fa-solid fa-arrow-right" /></span>
          </Link>
        ))}
      </div>
    </div>
  )
}
