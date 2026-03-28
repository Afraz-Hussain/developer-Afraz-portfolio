import React from 'react'
import Home from './Home'
import Skills from './Skills'
import Contact from './Contact'
import Aboutus from './Aboutus'
import Services from './Services'
import Projects from './Projects'

const Parent = () => {
  return (
    <div>
      <Home/>
      <Aboutus/>
      <Services/>
      <Skills/>
      <Projects/>
      <Contact/>
    </div>
  )
}

export default Parent
