// Checkout-Contact
import Field from './Field'

export default function CheckoutContact({ form }) {
  return (
    <section className="panel p-5 md:p-7">
      <h2 className="mb-4 font-display text-[22px] font-medium md:text-2xl">Contact</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Field form={form} name="email" label="Email" type="email" placeholder="you@example.com" autoComplete="email" message="Enter a valid email address." />
        <Field form={form} name="phone" label="Phone" optional type="tel" placeholder="+1 555 000 0000" autoComplete="tel" message="Enter a valid phone number." />
      </div>
    </section>
  )
}
