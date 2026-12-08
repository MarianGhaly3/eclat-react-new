// Small celebration when an order is placed. Removes itself after a few seconds.
import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'

const COLORS = ['#9E1F4B', '#FF7A6B', '#C8A165', '#EDE3FA', '#F7D9E3']

const makePieces = () =>
  Array.from({ length: 70 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    background: COLORS[i % COLORS.length],
    '--dx': `${Math.random() * 160 - 80}px`,
    animationDuration: `${1.8 + Math.random() * 1.8}s`,
    animationDelay: `${Math.random() * 0.5}s`,
    transform: `scale(${0.6 + Math.random() * 0.9})`,
  }))

export default function Confetti({ onDone }) {
  const [pieces] = useState(makePieces)

  useEffect(() => {
    const timer = setTimeout(onDone, 4500)
    return () => clearTimeout(timer)
  }, [onDone])

  if (prefersReducedMotion()) return null
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((style, i) => <i key={i} style={style} />)}
    </div>
  )
}
