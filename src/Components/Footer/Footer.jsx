import React from 'react'
import './Footer.css'

const Footer = () => {
  const year = new Date().getFullYear()

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer id="footer" className="footer-container">
      <div className="footer-overlay" aria-hidden="true"></div>

      <div className="footer-inner">
        <div className="footer-top">
          {/* Brand */}
         <img src="/logo.png" style={{width:"50px"}} alt="" />

          {/* Quick links */}
          <nav className="footer-links handwritten" aria-label="Footer">
            <a href="#about" className="footer-link">
              <ion-icon name="person-outline" aria-hidden="true"></ion-icon>
              <span>About</span>
            </a>
            <a href="#education" className="footer-link">
              <ion-icon name="school-outline" aria-hidden="true"></ion-icon>
              <span>Education</span>
            </a>
            <a href="#skills" className="footer-link">
              <ion-icon name="terminal-outline" aria-hidden="true"></ion-icon>
              <span>Skills</span>
            </a>
            <a href="#projects" className="footer-link">
              <ion-icon name="briefcase-outline" aria-hidden="true"></ion-icon>
              <span>Projects</span>
            </a>
            <a href="#achievements" className="footer-link">
              <ion-icon name="trophy-outline" aria-hidden="true"></ion-icon>
              <span>Achievements</span>
            </a>
            <a href="#extracurricular" className="footer-link">
              <ion-icon name="color-palette-outline" aria-hidden="true"></ion-icon>
              <span>ExtraCurricular</span>
            </a>
           
            <a href="#contact" className="footer-link">
              <ion-icon name="mail-outline" aria-hidden="true"></ion-icon>
              <span>Contact</span>
            </a>
          </nav>

          {/* Social */}
          <div className="footer-social">
            <a href="https://github.com/Yunusr714" target="_blank" rel="noreferrer" aria-label="GitHub">
              <ion-icon name="logo-github"></ion-icon>
            </a>
            <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <ion-icon name="logo-linkedin"></ion-icon>
            </a>
            <a href="mailto:your.email@example.com" aria-label="Email">
              <ion-icon name="mail-outline"></ion-icon>
            </a>
            <a href="https://yourdomain.com" target="_blank" rel="noreferrer" aria-label="Portfolio">
              <ion-icon name="globe-outline"></ion-icon>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="credits handwritten">
            © {year} Yunus R. • Built with React <ion-icon name="logo-react" aria-hidden="true"></ion-icon> • Art Mode
          </p>

          <button type="button" className="back-btn" onClick={scrollTop} aria-label="Back to top">
            <ion-icon name="arrow-up-outline" aria-hidden="true"></ion-icon>
            <span className="handwritten">Back to top</span>
          </button>

          {/* Decorative tapes */}
          <div className="tapes" aria-hidden="true">
            <div className="tape tl"></div>
            <div className="tape br"></div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer