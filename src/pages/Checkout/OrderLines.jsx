// The product rows shown in the order summary and on the confirmation screen.
import { useProducts } from '../../context/ProductsContext'
import { asset, money } from '../../utils/format'

export default function OrderLines({ items }) {
  const { getProduct } = useProducts()
  return (
    <>
      {items.map((item) => {
        const product = getProduct(item.productId)
        return (
          <div className="sum-line" key={item.id}>
            <div className="th"><img src={asset(product.image)} alt="" /><span className="q">{item.quantity}</span></div>
            <div className="min-w-0">
              <b className="block truncate text-[15px] font-semibold">{product.name}</b>
              <small className="text-[13px] text-muted">{item.color}</small>
            </div>
            <b className="text-[15px]">{money(item.itemTotal)}</b>
          </div>
        )
      })}
    </>
  )
}
