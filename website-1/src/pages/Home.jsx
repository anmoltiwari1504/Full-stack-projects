import React from 'react'
import Navbar from '../component/Navbar'
import Hero from './Hero'
import Working from './Working'
import NimbusCommuteTestimonial from './NimbusCommuteTestimonial'

const Home = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Working />
      <NimbusCommuteTestimonial/>
    </div>
  )
}

export default Home