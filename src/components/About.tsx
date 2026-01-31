import './About.css'

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about__inner">
        <div className="about__image-wrap">
          <img
            src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
            alt="Jenna Grace, photographer"
            className="about__image"
          />
        </div>
        <div className="about__content">
          <h2 className="about__title">About Jenna</h2>
          <p className="about__text">
            I’m a photographer who believes in the power of genuine moments — the kind that feel
            real, not posed. Whether it’s your wedding day, a family session, or a portrait that
            tells your story, I’m here to capture the emotion and beauty in between.
          </p>
          <p className="about__text">
            Based in the heart of Eagle Mountain, I work with natural light and a relaxed
            approach so you can be yourself in front of the camera. Let’s create something
            timeless together.
          </p>
        </div>
      </div>
    </section>
  )
}
