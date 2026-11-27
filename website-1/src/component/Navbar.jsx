import React from 'react'
import assets from '../assets/assets.js'

const Navbar = () => {
  return (
    <div className='w-full h-17.5 flex items-center justify-between px-10 fixed z-10 text-white '>
    <div className="bg-gray/20 rounded-full px-3 py-2">
  <img
    className="w-full object-contain"
    src={assets.logo}
    alt="Logo"
  />
</div>
      <div>

        <ul className='flex justify-evenly items-center bg-white/20 rounded-full px-3 py-2 gap-5'>
       <li className='border-none outline-none hover:underline'><a href="#">Features</a></li>
       <li className='border-none outline-none hover:underline'><a href="#">Benefits</a></li>
       <li className='border-none outline-none hover:underline'><a href="#">Signup Form</a></li>
        </ul>
      </div>
      <div className='bg-white/20 border-none outline-none hover:underline  rounded-full px-3 py-2'>
      <a href="#">Contacts</a>
      </div>
    
      

    </div>
  )
}

export default Navbar