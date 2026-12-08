// Checkout-Header: minimal header (brand · secure note · back to bag)
import { Link } from 'react-router-dom'

export default function CheckoutHeader() {
  return (
    <header className="topbar">
      <div className="container-x relative flex h-[64px] items-center justify-between gap-4 md:h-[76px]">
        <Link className="brand" to="/" aria-label="ÉCLAT home"><span className="brand-name">ÉCLAT</span><span className="brand-sub">Virtual Try-On</span></Link>
        <span className="flex items-center gap-2 text-sm font-medium text-ink-2"><i className="fa-solid fa-lock text-primary" /> Secure checkout</span>
        <Link className="link-more" to="/cart" aria-label="Back to bag"><i className="fa-solid fa-arrow-left" /> <span className="hidden sm:inline">Back to bag</span></Link>
      </div>
    </header>
  )
}
