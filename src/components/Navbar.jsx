import React from 'react'
import { IoIosSearch } from "react-icons/io";
import { NavLink } from 'react-router-dom';
import { IoIosCodeDownload } from "react-icons/io";

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-3 px-10 bg-black'>
        <div>
            <p className='text-white flex items-center text-xl font-bold'>Movies<IoIosCodeDownload className='w-15 h-15 text-[#FF3024]'/></p>
        </div>
        <div className='flex items-center gap-5'>
            <NavLink to='/' className='text-white text-md font-medium hover:border-b-2 border-[#FF3024] transition-all ease-in duration-75'>Home</NavLink>
            <NavLink to='/' className='text-white text-md font-medium hover:border-b-2 border-[#FF3024] transition-all ease-in duration-75'>Schedule</NavLink>
            <NavLink to='/movies' className='text-white text-md font-medium hover:border-b-2 border-[#FF3024] transition-all ease-in duration-75'>Movies</NavLink>
            <NavLink to='/' className='text-white text-md font-medium hover:border-b-2 border-[#FF3024] transition-all ease-in duration-75'>News</NavLink>
            <button><IoIosSearch className='w-5 h-5 text-white'/></button>
            <button className='bg-[#FF3024] px-4 py-2 rounded text-white font-medium cursor-pointer active:scale-95 '>sign up</button>
        </div>
    </div>
  )
}

export default Navbar