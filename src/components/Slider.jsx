import { useEffect, useRef, useState } from 'react'
import { useLocale } from '../locale.jsx'
import UiIcon from './UiIcon.jsx'

function useReducedMotion() {
  const [reduce, setReduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const apply = () => setReduce(media.matches)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [])
  return reduce
}

export default function Slider({ slides, label, autoplay = false, perView = 1 }) {
  const { t } = useLocale()
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const startX = useRef(null)
  const max = Math.max(slides.length - perView, 0)
  const current = Math.min(index, max)

  const go = (next) => {
    setIndex((value) => {
      const limit = Math.max(slides.length - perView, 0)
      const base = Math.min(value, limit)
      return (base + next + limit + 1) % (limit + 1)
    })
  }

  useEffect(() => {
    if (!autoplay || paused || hover || focus || reduce) return undefined
    const timer = window.setInterval(() => go(1), 6000)
    return () => window.clearInterval(timer)
  }, [autoplay, paused, hover, focus, reduce, perView, slides.length])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
  }

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    startX.current = event.clientX
  }

  const onPointerUp = (event) => {
    if (startX.current == null) return
    const delta = event.clientX - startX.current
    startX.current = null
    if (delta > 40) go(-1)
    if (delta < -40) go(1)
  }

  const shown = reduce ? slides.slice(current, current + perView) : slides
  const shift = reduce ? 0 : (current * 100) / slides.length

  return (
    <div
      className="slider"
      role="region"
      aria-roledescription={t('滑塊', 'carousel')}
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocus(false)
      }}
    >
      <div
        className="slider-viewport"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { startX.current = null }}
      >
        <div
          className={`slider-track${reduce ? ' is-instant' : ''}`}
          style={{
            transform: `translateX(-${shift}%)`,
            '--slides': shown.length,
            '--per': String(perView),
          }}
        >
          {shown.map((slide) => (
            <div className="slider-slide" key={slide.key}>{slide.node}</div>
          ))}
        </div>
      </div>
      <div className="slider-controls">
        <button type="button" className="slider-arrow" onClick={() => go(-1)} aria-label={t('上一張', 'Previous')}><UiIcon name="chevron-left" /></button>
        <div className="slider-dots">
          {Array.from({ length: max + 1 }, (_, dot) => (
            <button
              key={dot}
              type="button"
              className={dot === current ? 'is-current' : undefined}
              aria-label={t(`第 ${dot + 1} 張`, `Slide ${dot + 1}`)}
              aria-current={dot === current ? 'true' : undefined}
              onClick={() => setIndex(dot)}
            />
          ))}
        </div>
        <button type="button" className="slider-arrow" onClick={() => go(1)} aria-label={t('下一張', 'Next')}><UiIcon name="chevron-right" /></button>
        {autoplay && (
          <button
            type="button"
            className="slider-pause"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            <UiIcon name={paused ? 'play' : 'pause'} />
            {paused ? t('播放', 'Play') : t('暫停', 'Pause')}
          </button>
        )}
      </div>
    </div>
  )
}
