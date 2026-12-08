import { useCart } from 'react-use-cart'
import { useStore } from '../../context/StoreContext'
import CartHead from './CartHead'
import ShipBar from './ShipBar'
import CartItems from './CartItems'
import CartSummary from './CartSummary'
import CartEmpty from './CartEmpty'
import CartRecommended from './CartRecommended'
import StickyCheckout from './StickyCheckout'

export default function Cart() {
  const { isEmpty } = useCart()
  const { getTotals } = useStore()
  const totals = getTotals()
  const hasItems = !isEmpty

  return (
    <div className="container-x pt-4 pb-24 md:pt-5 md:pb-0">
      <CartHead />

      {hasItems ? (
        <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_340px] lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8">
          <div className="flex flex-col gap-4">
            <ShipBar totals={totals} />
            <CartItems />
          </div>
          <CartSummary totals={totals} />
        </div>
      ) : (
        <CartEmpty />
      )}

      <CartRecommended />
      {hasItems && <StickyCheckout total={totals.total} />}
    </div>
  )
}
