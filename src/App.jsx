import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Education from './Components/Education/Education'
import TechnicalSkills from './Components/TechnicalSkills/TechnicalSkills'
import Projects from './Components/Projects/Projects'
import Achievements from './Components/Achievement/Achievement'
import ExtraCurricular from './Components/ExtraCurricular/ExtraCurricular'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'


const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <About/>
      <Education/>
      <TechnicalSkills/>
      <Projects/>
      <Achievements/>
      <ExtraCurricular/>
      <Contact/>
      <Footer/>
    </>
  )
}

export default App