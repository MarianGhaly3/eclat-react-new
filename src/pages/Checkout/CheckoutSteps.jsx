// Checkout-Steps: Bag → Checkout → Confirmation. `step` is "checkout" or "done".
import { Fragment } from 'react'

const LABELS = ['Bag', 'Checkout', 'Confirmation']
const STATES = {
  checkout: ['done', 'on', ''],     // Bag finished, Checkout active
  done: ['done', 'done', 'on'],     // everything finished, Confirmation active
}

export default function CheckoutSteps({ step }) {
  return (
    <div className="stepper mx-auto mb-7 max-w-[560px] md:mb-10" aria-label="Progress">
      {LABELS.map((label, index) => {
        const state = STATES[step][index]
        const showCheck = state === 'done' || step === 'done'
        return (
          <Fragment key={label}>
            <span className={`flex items-center gap-2.5 ${state}`}>
              <span className="dot">{showCheck ? <i className="fa-solid fa-check" /> : index + 1}</span>
              <span className="hidden sm:inline">{label}</span>
            </span>
            {index < LABELS.length - 1 && <i className="bar" />}
          </Fragment>
        )
      })}
    </div>
  )
}
