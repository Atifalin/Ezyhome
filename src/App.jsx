import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Solutions from './components/Solutions'
import Security from './components/Security'
import Utility from './components/Utility'
import WhyChoose from './components/WhyChoose'
import Testimonials from './components/Testimonials'
import ROI from './components/ROI'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="bg-white">
      <Navbar scrolled={scrolled} />
      <Hero />
      <About />
      <Solutions />
      <Security />
      <Utility />
      <WhyChoose />
      <Testimonials />
      <ROI />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
