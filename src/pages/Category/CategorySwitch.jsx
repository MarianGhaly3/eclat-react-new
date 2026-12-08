// Category-Switch: pill links to the other categories
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../../context/ProductsContext'
import { asset } from '../../utils/format'

export default function CategorySwitch({ activeId }) {
  const { categories } = useProducts()
  const navRef = useRef(null)

  // On phones, scroll the row so the current category is visible
  useEffect(() => {
    const nav = navRef.current
    const active = nav.querySelector('.active')
    if (active && window.innerWidth < 901) nav.scrollLeft = active.offsetLeft - 16
  }, [activeId])

  return (
    <nav className="cat-switch mt-6 flex gap-3 overflow-x-auto pb-1" aria-label="Categories" ref={navRef}>
      {categories.map((category) => (
        <Link key={category.id} to={`/category/${category.id}`} className={category.id === activeId ? 'active' : ''}>
          <img src={asset(category.image)} alt="" />{category.name}
        </Link>
      ))}
    </nav>
  )
}
