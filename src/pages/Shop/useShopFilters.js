// All the filters of the Shop page in one place.
// Search text, categories, sort and "try-on ready" live in the URL (so links like /shop?cat=makeup work).
// Max price and colours are kept in local state.
import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useProducts } from '../../context/ProductsContext'
import { MAX_PRICE, SORT_OPTIONS, filterProducts } from '../../utils/catalog'

export default function useShopFilters() {
  const { products, categories, getCategory } = useProducts()
  const [params, setParams] = useSearchParams()
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE)
  const [colors, setColors] = useState([])

  /* ---- read the URL ---- */
  const query = params.get('q') || ''
  const tryOnOnly = params.get('tryon') === '1'
  const selectedCategories = params.getAll('cat').filter((id) => getCategory(id))
  const requestedSort = params.get('sort')
  const sort = SORT_OPTIONS.some((option) => option.value === requestedSort) ? requestedSort : 'featured'

  /* ---- change the URL (copy the params, edit them, save) ---- */
  const updateUrl = (edit) => {
    const next = new URLSearchParams(params)
    edit(next)
    setParams(next, { replace: true })
  }

  const setCategories = (ids) => updateUrl((next) => {
    next.delete('cat')
    ids.forEach((id) => next.append('cat', id))
  })
  const toggleCategory = (id) =>
    setCategories(selectedCategories.includes(id) ? selectedCategories.filter((x) => x !== id) : [...selectedCategories, id])

  const setTryOnOnly = (on) => updateUrl((next) => (on ? next.set('tryon', '1') : next.delete('tryon')))
  const setSort = (value) => updateUrl((next) => next.set('sort', value))
  const toggleColor = (name) => setColors((list) => (list.includes(name) ? list.filter((c) => c !== name) : [...list, name]))

  const reset = () => {
    setParams(new URLSearchParams(), { replace: true })
    setMaxPrice(MAX_PRICE)
    setColors([])
  }

  /* ---- the result ---- */
  const results = filterProducts(
    products,
    { categories: selectedCategories, tryOnOnly, maxPrice, colors, query, sort },
    getCategory,
  )

  return {
    categories, products, results,
    selectedCategories, setCategories, toggleCategory,
    tryOnOnly, setTryOnOnly,
    maxPrice, setMaxPrice,
    colors, toggleColor,
    sort, setSort,
    reset,
  }
}
