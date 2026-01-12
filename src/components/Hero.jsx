import React from 'react'
import HeroNav from './HeroNav'
import Card from './Card'

const Hero = () => {
  return (
    <div className='bg-black min-h-screen px-10 flex flex-col gap-10'>
        <HeroNav />
       <div className='flex flex-wrap items-center gap-8'>
         <Card />
        <Card />
        <Card />
        <Card />
        <Card />
       </div>
    </div>
  )
}

export default Hero