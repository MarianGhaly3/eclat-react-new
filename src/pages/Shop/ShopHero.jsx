// Shop-Breadcrumb + Shop-Hero: "Shop all" banner with a "Try everything live" button
import Breadcrumb from '../../components/Breadcrumb'
import { useProducts } from '../../context/ProductsContext'
import { useUI } from '../../context/UIContext'

export default function ShopHero() {
  const { products } = useProducts()
  const { openStudio } = useUI()
  const tryOnCount = products.filter((p) => p.tryOn).length

  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop' }]} />
      <section className="page-hero reveal mt-4 flex flex-col items-start justify-between gap-5 p-[22px] md:mt-5 md:flex-row md:items-center md:px-9 md:py-7">
        <div>
          <span className="eyebrow">The collection</span>
          <h1 className="h2 mt-2.5">Shop <em>all</em></h1>
          <p className="muted mt-3 text-[15px] md:text-base">{products.length} pieces — {tryOnCount} ready to try live on camera.</p>
        </div>
        <button className="btn btn-primary" onClick={() => openStudio()}><i className="fa-solid fa-camera" /> Try everything live</button>
      </section>
    </>
  )
}
