// Cart-Items: one row per product in the bag
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from 'react-use-cart'
import { useProducts } from '../../context/ProductsContext'
import { useStore } from '../../context/StoreContext'
import { useUI } from '../../context/UIContext'
import { asset, money } from '../../utils/format'

export default function CartItems() {
  const { getProduct, getCategory } = useProducts()
  const { items, removeItem } = useCart()
  const { changeQty, isSaved, toggleSaved } = useStore()
  const { showToast } = useUI()
  const [removing, setRemoving] = useState(null) // id of the row that is sliding out

  const remove = (id) => {
    setRemoving(id)
    setTimeout(() => {
      removeItem(id)
      setRemoving(null)
      showToast('Removed from your bag')
    }, 280)
  }

  return (
    <div className="panel divide-y divide-line overflow-hidden">
      {items.map((item) => {
        const product = getProduct(item.productId)
        const link = `/product/${product.id}`
        return (
          <div className={removing === item.id ? 'cart-line removing' : 'cart-line'} key={item.id}>
            <Link to={link}><img src={asset(product.image)} alt="" /></Link>

            <div className="flex min-w-0 flex-col gap-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <Link className="block text-base font-semibold" to={link}>{product.name}</Link>
                  <small className="text-[13px] text-muted">{getCategory(product.category).shortName} · {item.color}</small>
                </div>
                <b className="text-base">{money(item.itemTotal)}</b>
              </div>

              <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                <div className="qty !h-[38px]">
                  <button onClick={() => changeQty(item.id, -1)} aria-label="Decrease quantity">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => changeQty(item.id, 1)} aria-label="Increase quantity">+</button>
                </div>
                <div className="flex items-center gap-1 text-sm">
                  <button className="rounded-lg px-2.5 py-1.5 text-muted hover:text-primary" onClick={() => toggleSaved(product.id)}>
                    <i className={`fa-${isSaved(product.id) ? 'solid' : 'regular'} fa-heart`} /> <span className="hidden sm:inline">Save</span>
                  </button>
                  <button className="rounded-lg px-2.5 py-1.5 text-muted hover:text-primary" onClick={() => remove(item.id)} aria-label={`Remove ${product.name}`}>
                    <i className="fa-regular fa-trash-can" /> <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
