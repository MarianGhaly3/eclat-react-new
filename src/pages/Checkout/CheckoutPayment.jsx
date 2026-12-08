// Checkout-Payment: card details (demo only — nothing is sent anywhere)
import Field from './Field'

export default function CheckoutPayment({ form }) {
  return (
    <section className="panel p-5 md:p-7">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="font-display text-[22px] font-medium md:text-2xl">Payment</h2>
        <span className="flex items-center gap-1.5 text-[13px] text-muted"><i className="fa-solid fa-lock" /> Encrypted</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Field form={form} name="card" label="Card number" wide inputMode="numeric" placeholder="1234 5678 9012 3456" autoComplete="cc-number" maxLength={23} message="Enter a valid card number." />
        <Field form={form} name="cname" label="Name on card" wide autoComplete="cc-name" />
        <Field form={form} name="exp" label="Expiry" inputMode="numeric" placeholder="MM / YY" autoComplete="cc-exp" maxLength={7} message="Enter a valid future date." />
        <Field form={form} name="cvc" label="CVC" inputMode="numeric" placeholder="123" autoComplete="cc-csc" maxLength={4} message="3 or 4 digits." />
      </div>
      <p className="mt-4 text-[13px] text-muted">This is a front-end prototype — card details are validated in your browser and never sent anywhere.</p>
    </section>
  )
}
