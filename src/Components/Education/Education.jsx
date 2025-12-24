import React from 'react'
import './Education.css'

const Education = () => {
  return (
    <section id="education" className="edu-container">
      <div className="edu-overlay" aria-hidden="true"></div>

      <div className="edu-inner">
        <div className="edu-header">
          <h2 className="edu-title handwritten">
            Education
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">✎ study notes</div>
        </div>

        <div className="edu-list">
          {/* B.Tech */}
          <article className="edu-item">
            <div className="edu-icon">
              <ion-icon name="school-outline" aria-hidden="true"></ion-icon>
            </div>
            <div className="edu-card">
              <h3 className="edu-degree handwritten">B.Tech</h3>
              <p className="edu-place handwritten">GMRIT, Razam</p>
              <p className="edu-desc handwritten">
                Building strong foundations in software engineering, systems, and modern web practices.
              </p>
            </div>
          </article>

          {/* Intermediate */}
          <article className="edu-item">
            <div className="edu-icon">
              <ion-icon name="ribbon-outline" aria-hidden="true"></ion-icon>
            </div>
            <div className="edu-card">
              <h3 className="edu-degree handwritten">Intermediate</h3>
              <p className="edu-place handwritten">IIIT RK Valley</p>
              <p className="edu-desc handwritten">
                Strengthened core concepts, problem-solving, and collaborative learning.
              </p>
            </div>
          </article>

          {/* School */}
          <article className="edu-item">
            <div className="edu-icon">
              <ion-icon name="book-outline" aria-hidden="true"></ion-icon>
            </div>
            <div className="edu-card">
              <h3 className="edu-degree handwritten">School</h3>
              <p className="edu-place handwritten">Montessori, Nidadavole</p>
              <p className="edu-desc handwritten">
                Early curiosity, creativity, and fundamentals—where the journey began.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Education