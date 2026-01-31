import { useState, useEffect } from 'react'
import './Hero.css'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
  'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1920&q=80',
  'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=80',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920&q=80',
]

const AUTOPLAY_MS = 5000

export default function Hero() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_IMAGES.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [])

  const goTo = (i: number) => setIndex(((i % HERO_IMAGES.length) + HERO_IMAGES.length) % HERO_IMAGES.length)

  return (
    <section id="hero" className="hero">
      <div className="hero__content">
        <h1 className="hero__title">Jenna Grace Photography</h1>
        <p className="hero__tagline">Timeless moments, beautifully captured</p>
        <a href="#contact" className="hero__cta" onClick={(e) => {
          e.preventDefault()
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        }}>
          Get in touch
        </a>
      </div>
      <div className="hero__carousel-wrap">
        <div className="hero__carousel">
          {HERO_IMAGES.map((src, i) => (
            <div
              key={src}
              className={`hero__slide ${i === index ? 'hero__slide--active' : ''}`}
              style={{ backgroundImage: `url(${src})` }}
              aria-hidden={i !== index}
            />
          ))}
        </div>
        <div className="hero__controls">
          <button
            type="button"
            className="hero__arrow hero__arrow--prev"
            aria-label="Previous image"
            onClick={() => goTo(index - 1)}
          />
          <button
            type="button"
            className="hero__arrow hero__arrow--next"
            aria-label="Next image"
            onClick={() => goTo(index + 1)}
          />
          <div className="hero__dots" role="tablist" aria-label="Carousel slides">
            {HERO_IMAGES.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Slide ${i + 1}`}
                className={`hero__dot ${i === index ? 'hero__dot--active' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
