import { useState } from 'react'
import { useCart } from 'react-use-cart'
import { useStore } from '../../context/StoreContext'
import { useUI } from '../../context/UIContext'
import CheckoutHeader from './CheckoutHeader'
import CheckoutSteps from './CheckoutSteps'
import CheckoutEmpty from './CheckoutEmpty'
import CheckoutContact from './CheckoutContact'
import CheckoutShipping from './CheckoutShipping'
import CheckoutDelivery from './CheckoutDelivery'
import CheckoutPayment from './CheckoutPayment'
import CheckoutSummary from './CheckoutSummary'
import CheckoutSuccess from './CheckoutSuccess'
import CheckoutFooter from './CheckoutFooter'
import Confetti from './Confetti'
import useCheckoutForm from './useCheckoutForm'

// Three possible screens:
//   bag has items            -> the checkout form
//   bag empty, order placed  -> the confirmation
//   bag empty, no order      -> "your bag is empty"
export default function Checkout() {
  const { items, isEmpty, emptyCart } = useCart()
  const { getTotals, lastOrder, saveOrder, clearPromo } = useStore()
  const { showToast } = useUI()
  const form = useCheckoutForm()
  const [method, setMethod] = useState('standard')
  const [celebrating, setCelebrating] = useState(false)

  const screen = !isEmpty ? 'form' : lastOrder ? 'success' : 'empty'
  const totals = getTotals(method)

  const placeOrder = (event) => {
    event.preventDefault()
    const invalid = form.validateAll()
    if (invalid.length) {
      const field = document.getElementById(`f-${invalid[0]}`)
      field.scrollIntoView({ behavior: 'smooth', block: 'center' })
      field.focus({ preventScroll: true })
      showToast('Please check the highlighted fields')
      return
    }

    const { values } = form
    saveOrder({
      no: `EC-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      items,
      totals,
      method,
      name: values.first.trim(),
      email: values.email.trim(),
      ship: [values.addr.trim(), values.apt.trim(), `${values.city.trim()} ${values.zip.trim()}`, values.country].filter(Boolean),
    })
    clearPromo()
    emptyCart()
    setCelebrating(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <CheckoutHeader />
      <main id="main" tabIndex={-1} className="min-h-[70vh] overflow-x-clip outline-none">
        <div className="container-x pt-5 pb-16 md:pt-8 md:pb-24">
          {screen !== 'empty' && <CheckoutSteps step={screen === 'success' ? 'done' : 'checkout'} />}

          {screen === 'empty' && <CheckoutEmpty />}

          {screen === 'form' && (
            <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_340px] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10">
              <form id="checkoutForm" className="flex flex-col gap-5" onSubmit={placeOrder} noValidate autoComplete="on">
                <CheckoutContact form={form} />
                <CheckoutShipping form={form} />
                <CheckoutDelivery method={method} onChange={setMethod} getTotals={getTotals} />
                <CheckoutPayment form={form} />
              </form>
              <CheckoutSummary items={items} totals={totals} />
            </div>
          )}

          {screen === 'success' && <CheckoutSuccess order={lastOrder} />}
        </div>
      </main>
      <CheckoutFooter />
      {celebrating && <Confetti onDone={() => setCelebrating(false)} />}
    </>
  )
}
