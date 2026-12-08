// Cart-ShipBar: free-shipping progress
import { useEffect, useState } from 'react'
import { money } from '../../utils/format'

export default function ShipBar({ totals }) {
  // Start at 0 and grow to the real value, so the bar animates in
  const [width, setWidth] = useState(0)
  useEffect(() => {
    const frame = requestAnimationFrame(() => setWidth(Math.round(totals.freeShippingProgress * 100)))
    return () => cancelAnimationFrame(frame)
  }, [totals.freeShippingProgress])

  return (
    <div className="panel p-5">
      <div className="mb-3 flex items-center gap-2.5 text-[15px] font-medium">
        <i className="fa-solid fa-truck text-primary" />
        <span>
          {totals.remainingForFreeShipping > 0
            ? <>Add <b>{money(totals.remainingForFreeShipping)}</b> more for <b>free shipping</b></>
            : <>You’ve unlocked <b>free shipping</b> 🎉</>}
        </span>
      </div>
      <div className="ship-bar"><span style={{ width: `${width}%` }} /></div>
    </div>
  )
}
