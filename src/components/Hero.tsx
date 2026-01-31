import './Hero.css'

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="hero__overlay" />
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
    </section>
  )
}
