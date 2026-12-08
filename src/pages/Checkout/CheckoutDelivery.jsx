// Checkout-Delivery: standard or express
import { money } from '../../utils/format'

const OPTIONS = [
  { value: 'standard', title: 'Standard', time: '3–5 business days' },
  { value: 'express', title: 'Express', time: '1–2 business days' },
]

export default function CheckoutDelivery({ method, onChange, getTotals }) {
  return (
    <section className="panel p-5 md:p-7">
      <h2 className="mb-4 font-display text-[22px] font-medium md:text-2xl">Delivery</h2>
      <div className="grid gap-3">
        {OPTIONS.map((option) => {
          const { shipping } = getTotals(option.value)
          return (
            <label className="opt" key={option.value}>
              <input type="radio" name="ship" value={option.value} checked={method === option.value} onChange={() => onChange(option.value)} />
              <div className="flex-1"><strong>{option.title}</strong><small>{option.time}</small></div>
              <b>{shipping ? money(shipping) : 'Free'}</b>
            </label>
          )
        })}
      </div>
    </section>
  )
}
