import React from 'react'
import assets from '../assets/assets'

const Hero = () => {
  return (
    <div className='w-full min-h-screen text-white'>
      <div>
        <img src={assets.hero} alt="" />
        <div className='absolute bottom-5 left-140'>
          <h1 className='text-5xl text-center leading-none '>
         <b> Commute <br /> with Purpose </b>
             
        </h1>
          <p className='text-center text-xl'>Turn your daily transit into tangible <br /> rewards for the planet and your wallet</p>
          
          <a className='bg-white p-3 rounded-full absolute mt-5 left-20  text-center text-black hover:underline' href="#">Join the Movenment</a>
          </div>
 </div>
    </div>
  )
}

export default Hero