// Cart-Empty: shown when the bag has nothing in it
import { Link } from 'react-router-dom'
import { useUI } from '../../context/UIContext'

export default function CartEmpty() {
  const { openStudio } = useUI()
  return (
    <div className="empty">
      <h3 className="font-display">Your bag is empty</h3>
      <p>Try something on — you’ll know when it’s the one.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link className="btn btn-primary" to="/shop">Shop the collection</Link>
        <button className="btn btn-ghost" onClick={() => openStudio()}><i className="fa-solid fa-camera" /> Open live try-on</button>
      </div>
    </div>
  )
}
