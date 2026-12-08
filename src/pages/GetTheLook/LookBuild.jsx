// GetTheLook-Build: "Not seeing your style?" call to action
import { useUI } from '../../context/UIContext'
import { asset } from '../../utils/format'

export default function LookBuild() {
  const { openStudio } = useUI()
  return (
    <section className="pb-10 md:pb-16">
      <div className="promo-card rv flex flex-col items-start gap-4 p-7 md:flex-row md:items-center md:justify-between md:gap-8 md:p-12">
        <img src={asset('img/look1.webp')} alt="" />
        <div className="relative max-w-[520px]">
          <span className="pill pill-live" style={{ position: 'relative' }}><span className="dot-live" />Live studio</span>
          <h2 className="h2 mt-4 !text-white">Not seeing your style? <em>Build it live.</em></h2>
          <p className="mt-3">Open the camera, mix any pieces from the shop and save the look you love.</p>
        </div>
        <button className="btn relative" onClick={() => openStudio()}><i className="fa-solid fa-camera" /> Open try-on studio</button>
      </div>
    </section>
  )
}
