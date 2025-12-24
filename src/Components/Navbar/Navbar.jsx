import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <header className="nav">
      <div className="nav-inner">
        <a href="/" className="nav-brand handwritten" aria-label="Home">
          <span className="brand-mark"><img src="/logo.png" alt="" /></span>
        </a>

        <nav className="nav-links handwritten" aria-label="Main">
          <a href="#about" className="nav-link">
            <ion-icon name="person-outline" aria-hidden="true"></ion-icon>
            <span>About</span>
          </a>
          <a href="#work" className="nav-link">
            <ion-icon name="briefcase-outline" aria-hidden="true"></ion-icon>
            <span>Work</span>
          </a>
          <a href="#contact" className="nav-link">
            <ion-icon name="mail-outline" aria-hidden="true"></ion-icon>
            <span>Contact</span>
          </a>
          <div className="nav-social">
            <a href="https://github.com/Yunusr714" target="_blank" rel="noreferrer" aria-label="GitHub">
              <ion-icon name="logo-github"></ion-icon>
            </a>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar