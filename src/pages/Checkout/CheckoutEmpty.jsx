// Checkout-Empty: nothing in the bag and no previous order
import { Link } from 'react-router-dom'

export default function CheckoutEmpty() {
  return (
    <div className="empty mx-auto max-w-[640px]">
      <h3 className="font-display">Your bag is empty</h3>
      <p>Add a few pieces before checking out.</p>
      <Link className="btn btn-primary" to="/shop">Shop the collection</Link>
    </div>
  )
}
