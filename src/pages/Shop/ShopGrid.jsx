// Shop-Grid: product cards plus the "See it on you" promo tile
import ProductGrid from '../../components/ProductGrid'
import ShopPromo from './ShopPromo'

export default function ShopGrid({ products, onReset }) {
  return (
    <div className="pb-12 md:pb-16">
      <ProductGrid products={products} promo={<ShopPromo key="promo" />} onReset={onReset} />
    </div>
  )
}
