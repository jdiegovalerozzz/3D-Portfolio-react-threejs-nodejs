import React from 'react'
import Hero from './sections/Hero'
import ShowcaseSection from './sections/ShowcaseSection'
import NavBar from './Components/NavBar'
import LogoSection from './sections/LogoSection'
import FeatureCards from './sections/FeatureCards'
import TechStack from './sections/TechStack'
import Footer from './sections/Footer'


const PortfolioPage = () => {
  return (
    <>
    
    <NavBar />
      <Hero />
      <ShowcaseSection />
      <LogoSection />
      <FeatureCards />
      <TechStack />
      <Footer />
    </>
  )
}

export default PortfolioPage
