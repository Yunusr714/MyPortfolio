import React from 'react'
import './TechnicalSkills.css'

const TechnicalSkills = () => {
  return (
    <section id="skills" className="skills-container">
      <div className="skills-overlay" aria-hidden="true"></div>

      <div className="skills-inner">
        <div className="skills-header">
          <h2 className="skills-title handwritten">
            Technical Skills
            <span className="title-underline" aria-hidden="true"></span>
          </h2>
          <div className="sticker handwritten">⚙︎ toolbox</div>
        </div>

        <div className="skills-grid">
          {/* Ionicons where available */}
          <div className="skill-card">
            <div className="skill-icon">
              <ion-icon name="logo-html5" aria-hidden="true"></ion-icon>
            </div>
            <div className="skill-name handwritten">HTML5</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <ion-icon name="logo-css3" aria-hidden="true"></ion-icon>
            </div>
            <div className="skill-name handwritten">CSS3</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <ion-icon name="logo-javascript" aria-hidden="true"></ion-icon>
            </div>
            <div className="skill-name handwritten">JavaScript</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <ion-icon name="logo-react" aria-hidden="true"></ion-icon>
            </div>
            <div className="skill-name handwritten">React.js</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <ion-icon name="logo-nodejs" aria-hidden="true"></ion-icon>
            </div>
            <div className="skill-name handwritten">Node.js</div>
          </div>

          {/* Devicon for the rest */}
          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-express-original" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">Express.js</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-python-plain colored" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">Python</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-c-plain colored" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">C</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-php-plain colored" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">PHP</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-mysql-plain colored" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">MySQL</div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <i className="devicon-mongodb-plain colored" aria-hidden="true"></i>
            </div>
            <div className="skill-name handwritten">MongoDB</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TechnicalSkills