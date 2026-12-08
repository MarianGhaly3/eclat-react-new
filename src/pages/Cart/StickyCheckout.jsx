// Cart-StickyCheckout: mobile bar with the total and a checkout button
import { Link } from 'react-router-dom'
import { money } from '../../utils/format'

export default function StickyCheckout({ total }) {
  return (
    <div className="sticky-buy on fixed inset-x-0 bottom-0 z-[55] flex items-center gap-3 px-4 py-3 md:hidden">
      <div className="flex-1 leading-tight">
        <small className="text-muted">Total</small>
        <div className="text-lg font-semibold">{money(total)}</div>
      </div>
      <Link className="btn btn-primary" to="/checkout"><i className="fa-solid fa-lock" /> Checkout</Link>
    </div>
  )
}
