// Home-Hero: headline slider (photo + text cross-fade every 6s), CTAs and floating try-on stickers
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import CountUp from '../../components/CountUp'
import { useUI } from '../../context/UIContext'
import { prefersReducedMotion } from '../../hooks/useReducedMotion'
import { asset } from '../../utils/format'

const SLIDES = [
  {
    image: 'img/hero.webp',
    title: <>Try, Style<br />&amp; <em>Discover</em></>,
    text: 'Glasses, jewelry and makeup — all tried live on your face with AI, before you buy.',
  },
  {
    image: 'img/look1.webp',
    title: <>Your shade,<br /><em>matched</em> by AI</>,
    text: 'Our skin-tone scan suggests the lip and cheek shades that flatter you most.',
  },
  {
    image: 'img/look3.webp',
    title: <>Build the<br /><em>whole look</em></>,
    text: 'Layer frames, hoops and a lip together, then save the look or shop it in one tap.',
  },
]
const FADE_MS = 250
const AUTOPLAY_MS = 6000

export default function HomeHero() {
  const { openStudio } = useUI()
  const [index, setIndex] = useState(0)
  const [fading, setFading] = useState(false)
  const [autoplay, setAutoplay] = useState(() => !prefersReducedMotion())

  // Fade out, swap the slide, fade back in
  const goTo = useCallback((next) => {
    setFading(true)
    setTimeout(() => { setIndex(next); setFading(false) }, FADE_MS)
  }, [])

  // Load the other photos early so the cross-fade never waits
  useEffect(() => { SLIDES.forEach((slide) => { new Image().src = asset(slide.image) }) }, [])

  // Autoplay: after each slide, schedule the next one
  useEffect(() => {
    if (!autoplay) return
    const timer = setTimeout(() => goTo((index + 1) % SLIDES.length), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [autoplay, index, goTo])

  const pickSlide = (next) => {
    setAutoplay(false) // the shopper took control
    goTo(next)
  }

  const slide = SLIDES[index]
  const fade = { opacity: fading ? 0 : 1, transition: `opacity ${FADE_MS}ms` }

  return (
    <section className="container-x pt-3 md:pt-6 reveal">
      <div className="hero-card grid min-h-0 rounded-[26px] md:min-h-[560px] md:grid-cols-[1fr_1.1fr] md:rounded-[32px]">
        <div className="hero-copy relative z-[1] flex max-w-[560px] flex-col justify-center gap-4 px-[22px] pt-7 md:gap-[22px] md:p-[clamp(32px,5vw,72px)]">
          <span className="eyebrow">Virtual Try-On</span>
          <h1 className="h1" style={fade}>{slide.title}</h1>
          <p style={fade}>{slide.text}</p>
          <div className="flex flex-wrap gap-3">
            <button className="btn btn-primary glow-cta" onClick={() => openStudio()}>
              <i className="fa-solid fa-camera" /> Try It On Now <i className="fa-solid fa-arrow-right" />
            </button>
            <Link className="btn btn-ghost" to="/shop">Shop collection</Link>
          </div>
          <div className="hero-dots mt-2 flex gap-2">
            {SLIDES.map((_, i) => (
              <button key={i} className={i === index ? 'on' : ''} onClick={() => pickSlide(i)} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
        </div>

        <div className="hero-img">
          <img src={asset(slide.image)} alt="Woman wearing aviator sunglasses, gold hoops and a flower pendant" style={{ opacity: fading ? 0 : 1 }} />
        </div>
        <div className="hero-orb" aria-hidden="true" />
        <div className="hero-scan" aria-hidden="true"><i /><i /><i /><i /><b /></div>

        <div className="sticker s1" aria-hidden="true"><img src={asset('img/p-lipstick.webp')} alt="" /><span>Berry · 98%</span></div>
        <div className="sticker s2" aria-hidden="true"><img src={asset('img/p-hoops.webp')} alt="" /><span>Lou Hoops</span></div>
        <div className="sticker s3" aria-hidden="true"><i className="fa-solid fa-wand-magic-sparkles" /><span>AI match</span></div>

        <div className="live-now rv"><span className="dot-live" /><CountUp to={2148} /> people trying on now</div>

        <Link className="hero-float" to="/product/sol-aviator">
          <img src={asset('img/p-aviator.webp')} alt="" />
          <div className="flex-1">
            <strong>Solène Aviator</strong>
            <small>AI fit score · 96% for oval faces</small>
            <div className="fit-meter"><span style={{ width: '96%' }} /></div>
          </div>
        </Link>
      </div>
    </section>
  )
}
