import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// After every page change: jump to the #hash target if there is one, otherwise to the top.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.querySelector(hash)
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
