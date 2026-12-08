// GetTheLook-Breadcrumb + GetTheLook-Hero: intro banner with a "Build your own" button
import Breadcrumb from '../../components/Breadcrumb'
import { useUI } from '../../context/UIContext'

export default function LookHero() {
  const { openStudio } = useUI()
  return (
    <>
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Get the look' }]} />
      <section className="page-hero reveal mt-4 flex flex-col items-start justify-between gap-5 p-[22px] md:mt-5 md:flex-row md:items-center md:px-9 md:py-7">
        <div>
          <span className="eyebrow">Mix &amp; Match</span>
          <h1 className="h2 mt-2.5">Get the <em>look</em></h1>
          <p className="muted mt-3 max-w-[52ch] text-[15px] md:text-base">Three outfits, styled by our team. Try the whole look live on your face, then bag every piece in one tap.</p>
        </div>
        <button className="btn btn-primary" onClick={() => openStudio()}><i className="fa-solid fa-camera" /> Build your own live</button>
      </section>
    </>
  )
}
