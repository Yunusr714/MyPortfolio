import React from 'react'
import './About.css'

const About = () => {
  return (
    <section id="about" className="about-container">
      <div className="about-overlay" aria-hidden="true"></div>

      <div className="about-inner">
        <h2 className="about-title handwritten">
          About Me
          <span className="title-underline" aria-hidden="true"></span>
        </h2>

        <p className="about-text handwritten">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. 
          Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet. 
          Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. 
          Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos...
          <ion-icon class="end-icon" name="pencil-outline" aria-hidden="true"></ion-icon>
        </p>
      </div>
    </section>
  )
}

export default About