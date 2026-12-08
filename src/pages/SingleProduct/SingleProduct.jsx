import { useEffect, useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { useProducts } from '../../context/ProductsContext'
import useScrolledPast from '../../hooks/useScrolledPast'
import ProductBreadcrumb from './ProductBreadcrumb'
import ProductGallery from './ProductGallery'
import ProductInfo from './ProductInfo'
import ProductRelated from './ProductRelated'
import ProductStickyBuy from './ProductStickyBuy'

// Finds the product from the URL. The inner page is keyed by product id,
// so opening another product resets the colour, quantity and gallery.
export default function SingleProduct() {
  const { productId } = useParams()
  const { getProduct } = useProducts()
  const product = getProduct(productId)

  if (!product) return <Navigate to="/shop" replace />
  return <ProductPage key={product.id} product={product} />
}

function ProductPage({ product }) {
  const { getCategory } = useProducts()
  const category = getCategory(product.category)

  // Choices shared by the info panel and the mobile sticky bar
  const [color, setColor] = useState(product.colors[0].name)
  const [qty, setQty] = useState(1)

  // The sticky bar appears once the main "Add to bag" button has scrolled out of view
  const addButtonRef = useRef(null)
  const addButtonGone = useScrolledPast(addButtonRef)

  useEffect(() => { document.title = `${product.name} — ÉCLAT` }, [product])

  return (
    <div className="container-x pt-4 md:pt-5">
      <ProductBreadcrumb product={product} category={category} />

      <div className="mt-4 grid items-start gap-6 md:mt-5 md:grid-cols-[1.152fr_1fr] md:gap-14">
        <ProductGallery product={product} />
        <ProductInfo product={product} category={category} color={color} onColor={setColor} qty={qty} onQty={setQty} addButtonRef={addButtonRef} />
      </div>

      <ProductRelated product={product} category={category} />
      <ProductStickyBuy product={product} color={color} qty={qty} visible={addButtonGone} />
    </div>
  )
}
