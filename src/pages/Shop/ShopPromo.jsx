// A promo tile that sits inside the product grid: "Not sure? See it on you."
import { useUI } from '../../context/UIContext'
import { asset } from '../../utils/format'

export default function ShopPromo() {
  const { openStudio } = useUI()
  return (
    <div className="promo-card rv col-span-2 flex flex-col justify-between gap-4 p-5 md:p-7">
      <img src={asset('img/look1.webp')} alt="" />
      <span className="pill pill-live" style={{ alignSelf: 'flex-start', position: 'relative' }}><span className="dot-live" />Live studio</span>
      <h3 className="text-[26px] leading-tight md:text-[32px]">Not sure? <em>See it on you.</em></h3>
      <p className="max-w-[34ch]">Open the camera and try every piece on this page in one session.</p>
      <button className="btn self-start" onClick={() => openStudio()}><i className="fa-solid fa-camera" /> Open camera</button>
    </div>
  )
}
