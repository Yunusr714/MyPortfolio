import React from 'react'
import './Hero.css'

const Hero = () => {
  return (
    <section className="hero-container h-screen">
      <div className="hero-overlay" aria-hidden="true"></div>

      <div className="hero-inner">
        {/* Left column */}
        <div className="hero-left">
          <div className="hero-greeting handwritten">
            <ion-icon name="hand-left-outline" aria-hidden="true"></ion-icon>
            <span>Hey, I’m</span>
          </div>

          <h1 className="hero-title handwritten">
            Abdul Yunus 
          </h1>

          <p className="hero-subtitle handwritten">
            Full Stack web dev
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              <ion-icon name="briefcase-outline" aria-hidden="true"></ion-icon>
              <span>View Work</span>
            </a>
            <a href="#contact" className="btn btn-ghost">
              <ion-icon name="mail-outline" aria-hidden="true"></ion-icon>
              <span>Contact</span>
            </a>
          </div>

          <div className="hero-social">
            <a href="https://github.com/Yunusr714" target="_blank" rel="noreferrer" className="social-btn" aria-label="GitHub">
              <ion-icon name="logo-github"></ion-icon>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="social-btn" aria-label="LinkedIn">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
            <a href="mailto:you@example.com" className="social-btn" aria-label="Email">
              <ion-icon name="mail-outline"></ion-icon>
            </a>
          </div>
        </div>

        {/* Right side doodles */}
        <div className="hero-right" aria-hidden="true">
         
          <img src="/yunus2.png" alt="" />
        </div>
      </div>
    </section>
  )
}

export default Hero