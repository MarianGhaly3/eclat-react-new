// Checkout-Summary: items, totals and the place-order button
import TotalsRows from '../../components/TotalsRows'
import OrderLines from './OrderLines'

export default function CheckoutSummary({ items, totals }) {
  return (
    <aside className="panel flex flex-col gap-4 p-5 md:sticky md:top-[96px] md:p-6" aria-label="Order summary">
      <h2 className="font-display text-[22px] font-medium md:text-2xl">Order summary</h2>
      <div className="flex flex-col gap-3.5"><OrderLines items={items} /></div>
      <div className="flex flex-col gap-2.5 border-t border-line pt-4 text-[15px]"><TotalsRows totals={totals} /></div>
      <button className="btn btn-primary btn-block !h-[54px]" type="submit" form="checkoutForm"><i className="fa-solid fa-lock" /> Place order</button>
      <p className="text-center text-[12px] text-muted">By placing your order you agree to the ÉCLAT terms &amp; 30-day returns policy.</p>
    </aside>
  )
}
