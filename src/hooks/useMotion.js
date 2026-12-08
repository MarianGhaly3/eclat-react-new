import { useEffect } from 'react'
import { prefersReducedMotion } from './useReducedMotion'

/**
 * Site-wide motion that is driven by class names (the keyframes live in public/css/motion.css).
 * Call it once, in the app shell.
 *
 *   M-12  Scroll reveal    elements with the class "rv" fade and rise in, staggered by 70ms
 *   M-11  Tilt + spotlight ".card" and ".cat" follow the pointer in 3D
 *
 * Note: keep the className of an "rv" element constant between renders, otherwise React
 * would overwrite the "in" class that this hook adds.
 */
export default function useMotion() {
  useEffect(() => {
    const reduce = prefersReducedMotion()
    const canObserve = 'IntersectionObserver' in window
    document.body.classList.toggle('js-rv', !reduce && canObserve)

    /* ---- M-12 scroll reveal ---- */
    const show = (el) => {
      el.classList.add('in')
      // drop the stagger delay after the entrance so hover and tilt feel instant
      setTimeout(() => { el.style.transitionDelay = '' }, 1100)
    }

    const observer = canObserve && !reduce
      ? new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            const el = entry.target
            observer.unobserve(el)
            const siblings = [...el.parentElement.children].filter((x) => x.classList.contains('rv'))
            el.style.transitionDelay = Math.min(siblings.indexOf(el), 6) * 70 + 'ms'
            show(el)
          })
        }, { rootMargin: '0px 0px -8% 0px' })
      : null

    // Find new ".rv" elements (route changes, filters, data) and start watching them
    const watchNewElements = () => {
      document.querySelectorAll('.rv:not([data-rv])').forEach((el) => {
        el.dataset.rv = '1'
        if (observer) observer.observe(el)
        else show(el)
      })
    }
    watchNewElements()
    let frame = 0
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(watchNewElements)
    })
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true })

    /* ---- M-11 tilt + spotlight ---- */
    const onPointerMove = (e) => {
      const target = e.target.closest?.('.card, .cat')
      document.querySelectorAll('.tilt-on').forEach((el) => {
        if (el === target) return
        el.classList.remove('tilt-on')
        el.style.removeProperty('--rx')
        el.style.removeProperty('--ry')
      })
      if (!target) return
      const box = target.getBoundingClientRect()
      const x = (e.clientX - box.left) / box.width - 0.5
      const y = (e.clientY - box.top) / box.height - 0.5
      target.classList.add('tilt-on')
      target.style.setProperty('--rx', (-y * 6).toFixed(2) + 'deg')
      target.style.setProperty('--ry', (x * 8).toFixed(2) + 'deg')
      target.style.setProperty('--mx', (x + 0.5) * 100 + '%')
      target.style.setProperty('--my', (y + 0.5) * 100 + '%')
    }
    const canTilt = !reduce && matchMedia('(hover: hover)').matches
    if (canTilt) document.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      observer?.disconnect()
      mutations.disconnect()
      cancelAnimationFrame(frame)
      document.removeEventListener('pointermove', onPointerMove)
    }
  }, [])
}
