import { useEffect, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import ProductGrid from '../../components/ProductGrid'
import { useProducts } from '../../context/ProductsContext'
import { filterProducts } from '../../utils/catalog'
import CategoryHero from './CategoryHero'
import CategorySwitch from './CategorySwitch'
import CategoryGuide from './CategoryGuide'
import CategoryToolbar from './CategoryToolbar'
import CategoryCompleteLook from './CategoryCompleteLook'

// Finds the category from the URL. The inner page is keyed by category id,
// so moving to another category starts with fresh filters.
export default function Category() {
  const { categoryId } = useParams()
  const { getCategory } = useProducts()
  const category = getCategory(categoryId)

  if (!category) return <Navigate to="/shop" replace />
  return <CategoryPage key={category.id} category={category} />
}

function CategoryPage({ category }) {
  const { products, getCategory } = useProducts()
  const [subcategory, setSubcategory] = useState('')
  const [sort, setSort] = useState('featured')

  useEffect(() => { document.title = `${category.name} — ÉCLAT` }, [category])

  const inCategory = products.filter((p) => p.category === category.id)
  const tryOnCount = inCategory.filter((p) => p.tryOn).length
  const results = filterProducts(inCategory, { subcategory, sort }, getCategory)

  return (
    <div className="container-x pt-4 md:pt-5">
      <CategoryHero category={category} tryOnCount={tryOnCount} />
      <CategorySwitch activeId={category.id} />
      <CategoryGuide category={category} />
      <CategoryToolbar category={category} subcategory={subcategory} onSubcategory={setSubcategory} count={results.length} sort={sort} onSort={setSort} />
      <div className="pb-6 md:pb-10">
        <ProductGrid products={results} onReset={() => setSubcategory('')} />
      </div>
      <CategoryCompleteLook categoryId={category.id} />
    </div>
  )
}
