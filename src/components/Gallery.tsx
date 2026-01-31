import './Gallery.css'

const GALLERY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    alt: 'Wedding moment',
  },
  {
    src: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80',
    alt: 'Portrait session',
  },
  {
    src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    alt: 'Couple portrait',
  },
  {
    src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80',
    alt: 'Wedding detail',
  },
  {
    src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=80',
    alt: 'Family moment',
  },
  {
    src: 'https://images.unsplash.com/photo-1529634845929-53c2d122b763?w=800&q=80',
    alt: 'Outdoor portrait',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="gallery">
      <div className="gallery__inner">
        <h2 className="gallery__title">Gallery</h2>
        <p className="gallery__subtitle">A glimpse of recent work</p>
        <div className="gallery__grid">
          {GALLERY_IMAGES.map((img, i) => (
            <div key={i} className="gallery__item">
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
