import React from 'react'
import AboutHero from '../components/HeroAbout'
import Testimonials from '../components/Testimonial'
import OurStory from '../components/SecondAbout'
import StatsSection from '../components/StatsSection'
import VisionMission from '../components/VisionMission'

const About = () => {
  return (
   <>
   <AboutHero/>
   <OurStory/>
   <Testimonials/>
   <VisionMission/>
   <StatsSection/>
   </>
  )
}

export default About