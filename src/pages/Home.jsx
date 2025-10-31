import React from 'react'
import HeroAquaDefineEnhanced from '../components/Hero'
import AboutMistyRO from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'
import FeaturedProducts from '../components/FeaturedProduct'
import StatsSection from '../components/StatsSection'
import ServiceSection from '../components/ServiceSection'
import FAQKanpur from '../components/Faq'
import Testimonials from '../components/Testimonial'

const Home = () => {
  return (
    <>
   <HeroAquaDefineEnhanced/>
   <AboutMistyRO/>
   <WhyChooseUs/>
   <FeaturedProducts/>
   <StatsSection/>
   <ServiceSection/>
   <Testimonials/>
    <FAQKanpur/>
    </>
  )
}

export default Home