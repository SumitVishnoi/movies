import React from 'react'

const HeroNav = () => {
  return (
    <div className='flex gap-5'>
        <button className='w-25 py-1 rounded text-white bg-[#FF3024]'>All Films</button>
        <button className='w-25 py-1 bg-[#191919] rounded text-white'>2D</button>
        <button className='w-25 py-1 bg-[#191919] rounded text-white'>3D</button>
        <button className='w-25 py-1 bg-[#191919] rounded text-white'>IMAX</button>
        <button className='w-25 py-1 bg-[#191919] rounded text-white'>IMAX 3D</button>
    </div>
  )
}

export default HeroNav