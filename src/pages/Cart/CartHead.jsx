// Cart-Breadcrumb + Cart-Head: "Home / Bag" and the page title
import { Link } from 'react-router-dom'
import Breadcrumb from '../../components/Breadcrumb'

export default function CartHead() {
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Bag' }]} />
      <header className="mt-4 mb-6 flex items-end justify-between gap-4 md:mt-5 md:mb-8">
        <div>
          <span className="eyebrow">Shopping bag</span>
          <h1 className="h2 mt-2.5">Your <em>bag</em></h1>
        </div>
        <Link className="link-more hidden md:inline-flex" to="/shop">Continue shopping <i className="fa-solid fa-arrow-right" /></Link>
      </header>
    </>
  )
}
