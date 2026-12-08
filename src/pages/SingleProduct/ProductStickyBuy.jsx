// Product-StickyBuy: mobile add-to-bag bar. It slides in once the main "Add to bag" button has scrolled away.
import { useStore } from '../../context/StoreContext'
import { useUI } from '../../context/UIContext'
import { money } from '../../utils/format'

export default function ProductStickyBuy({ product, color, qty, visible }) {
  const { addToCart } = useStore()
  const { openStudio } = useUI()

  return (
    <div className={visible ? 'sticky-buy on fixed inset-x-0 bottom-[76px] z-[55] flex gap-2.5 px-4 py-2.5 md:hidden' : 'sticky-buy fixed inset-x-0 bottom-[76px] z-[55] flex gap-2.5 px-4 py-2.5 md:hidden'}>
      {product.tryOn && (
        <button className="btn btn-outline" onClick={() => openStudio({ products: [product.id] })}><i className="fa-solid fa-camera" /> Try on</button>
      )}
      <button className="btn btn-primary flex-1" onClick={() => addToCart(product.id, color, qty)}>Add · {money(product.price)}</button>
    </div>
  )
}
