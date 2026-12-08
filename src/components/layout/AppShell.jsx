// Everything that lives on top of every page: background glow, drawers, try-on studio, toast.
import { Outlet } from 'react-router-dom'
import Aura from './Aura'
import Toast from './Toast'
import ScrollToTop from './ScrollToTop'
import AppDrawer from '../drawers/AppDrawer'
import TryOnStudio from '../TryOnStudio'
import useMotion from '../../hooks/useMotion'

export default function AppShell() {
  useMotion() // scroll-reveal + card tilt (see hooks/useMotion.js)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Aura />
      <ScrollToTop />
      <Outlet />
      <AppDrawer />
      <TryOnStudio />
      <Toast />
    </>
  )
}
