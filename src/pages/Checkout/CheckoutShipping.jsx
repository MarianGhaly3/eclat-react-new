// Checkout-Shipping: delivery address
import Field from './Field'

const COUNTRIES = ['United States', 'United Kingdom', 'United Arab Emirates', 'Egypt', 'Saudi Arabia', 'Canada', 'France', 'Germany']

export default function CheckoutShipping({ form }) {
  return (
    <section className="panel p-5 md:p-7">
      <h2 className="mb-4 font-display text-[22px] font-medium md:text-2xl">Shipping address</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Field form={form} name="first" label="First name" autoComplete="given-name" />
        <Field form={form} name="last" label="Last name" autoComplete="family-name" />
        <Field form={form} name="addr" label="Address" wide autoComplete="address-line1" />
        <Field form={form} name="apt" label="Apartment, suite" optional wide message={null} autoComplete="address-line2" />
        <Field form={form} name="city" label="City" autoComplete="address-level2" />
        <Field form={form} name="zip" label="Postal code" autoComplete="postal-code" />
        <Field form={form} name="country" label="Country" wide as="select" autoComplete="country-name">
          {COUNTRIES.map((country) => <option key={country}>{country}</option>)}
        </Field>
      </div>
    </section>
  )
}
