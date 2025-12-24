import React from 'react'
import './ExtraCurricular.css'

const items = [
  {
    title: 'Sketch Jam',
    icon: 'brush-outline',
    src: '/art/art1.jpg',
    fallback: 'https://picsum.photos/seed/art1/800/600',
  },
  {
    title: 'Festival Poster',
    icon: 'color-palette-outline',
    src: '/art/art2.jpg',
    fallback: 'https://picsum.photos/seed/art2/800/600',
  },
  {
    title: 'Comic Frames',
    icon: 'images-outline',
    src: '/art/art3.jpg',
    fallback: 'https://picsum.photos/seed/art3/800/600',
  },
  {
    title: 'Character Concepts',
    icon: 'easel-outline',
    src: '/art/art4.jpg',
    fallback: 'https://picsum.photos/seed/art4/800/600',
  },
]

const ExtraCurricular = () => {
  return (
    <section id="extracurricular" className="extra-container">
      <div className="extra-overlay" aria-hidden="true"></div>

      <div className="extra-inner">
        <div className="extra-header">
          <h2 className="extra-title handwritten">
            ExtraCurricular Activities
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">✎ art & clubs</div>
        </div>

        <div className="extra-grid">
          {items.map((item) => (
            <article key={item.title} className="extra-card">
              <div className="thumb">
                <img
                  src={item.src}
                  alt={`${item.title} artwork`}
                  onError={(e) => { e.currentTarget.src = item.fallback }}
                  loading="lazy"
                />
                <div className="thumb-sticker">
                  <ion-icon name={item.icon} aria-hidden="true"></ion-icon>
                </div>
              </div>

              <h3 className="thumb-title handwritten">{item.title}</h3>

              {/* Decorative tapes */}
              <div className="tapes" aria-hidden="true">
                <div className="tape tl"></div>
                <div className="tape br"></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExtraCurricular