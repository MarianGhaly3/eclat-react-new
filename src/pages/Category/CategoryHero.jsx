// Category-Breadcrumb + Category-Hero: banner with title, blurb and buttons
import { Link } from 'react-router-dom'
import Breadcrumb from '../../components/Breadcrumb'
import { useUI } from '../../context/UIContext'
import { asset } from '../../utils/format'

export default function CategoryHero({ category, tryOnCount }) {
  const { openStudio } = useUI()
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Shop', to: '/shop' }, { label: category.name }]} />
      <section className="cat-hero reveal mt-4 md:mt-5">
        <img src={asset(category.banner)} alt="" />
        <div className="inner">
          <span className="eyebrow">{tryOnCount ? `${tryOnCount} try-on ready` : 'New season'}</span>
          <h1 className="h1 text-[clamp(36px,4.6vw,60px)]">{category.name}</h1>
          <p>{category.description}</p>
          <div className="hero-ctas flex flex-wrap gap-3">
            {tryOnCount > 0 && (
              <button className="btn btn-primary" onClick={() => openStudio({ category: category.id })}>
                <i className="fa-solid fa-camera" /> Try {category.shortName.toLowerCase()} live
              </button>
            )}
            <Link className="btn btn-ghost" to="/shop">All categories</Link>
          </div>
        </div>
      </section>
    </>
  )
}
