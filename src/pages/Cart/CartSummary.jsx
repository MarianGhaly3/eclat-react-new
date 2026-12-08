// Cart-Summary: totals, promo code and the checkout button
import { useState } from 'react'
import { Link } from 'react-router-dom'
import TotalsRows from '../../components/TotalsRows'
import { useStore } from '../../context/StoreContext'
import { useUI } from '../../context/UIContext'

export default function CartSummary({ totals }) {
  const { applyPromo, clearPromo } = useStore()
  const { showToast } = useUI()
  const [code, setCode] = useState('')
  const [invalid, setInvalid] = useState(false)

  const submitCode = (event) => {
    event.preventDefault()
    if (!code.trim()) return
    if (applyPromo(code)) {
      setCode('')
      setInvalid(false)
      showToast('Promo code applied')
    } else {
      setInvalid(true)
    }
  }

  return (
    <aside className="panel flex flex-col gap-4 p-5 md:sticky md:top-[96px] md:p-6" aria-label="Order summary">
      <h2 className="font-display text-[24px] font-medium">Order summary</h2>
      <div className="flex flex-col gap-2.5 text-[15px]"><TotalsRows totals={totals} showCount /></div>

      <div>
        <div className="opt-label">Promo code</div>
        <form className="code-row" onSubmit={submitCode}>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="ECLAT10" autoComplete="off" aria-label="Promo code" />
          <button className="btn btn-ghost btn-sm !h-[44px]">Apply</button>
        </form>
        <p className="mt-2 min-h-[18px] text-[13px]">
          {totals.promoCode && (
            <>
              <span className="text-success"><i className="fa-solid fa-circle-check" /> {totals.promoCode} applied — {totals.promo.label}</span>{' '}
              <button className="underline text-muted" onClick={clearPromo}>Remove</button>
            </>
          )}
          {invalid && !totals.promoCode && <span style={{ color: '#D7263D' }}>That code isn’t valid. Try ECLAT10 or FREESHIP.</span>}
        </p>
      </div>

      <Link className="btn btn-primary btn-block" to="/checkout"><i className="fa-solid fa-lock" /> Checkout securely</Link>
      <ul className="grid gap-2 text-[13px] text-ink-2">
        <li><i className="fa-solid fa-rotate-left w-5 text-primary" /> 30-day easy returns</li>
        <li><i className="fa-solid fa-shield-halved w-5 text-primary" /> Secure, encrypted checkout</li>
      </ul>
    </aside>
  )
}
