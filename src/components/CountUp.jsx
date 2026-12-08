import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useReducedMotion'

// A number that counts up from 0 the first time it scrolls into view (motion M-06).
export default function CountUp({ to, prefix = '', suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const animate = !prefersReducedMotion() && 'IntersectionObserver' in window
  const [value, setValue] = useState(animate ? 0 : to)

  useEffect(() => {
    if (!animate) return
    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration)
        setValue(Math.round(to * (1 - Math.pow(1 - progress, 3)))) // ease-out
        if (progress < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    })
    observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [animate, to, duration])

  return <b ref={ref}>{prefix}{value.toLocaleString('en-US')}{suffix}</b>
}
