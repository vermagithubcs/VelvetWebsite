import React from 'react'
import { navLinks } from '../Context'
import logo from "../../public/images/logo.png"
const Navbar = () => {
  return (
    <>
    <div className='fixed left-0 top-0 h-20 w-screen flex items-center justify-around z-50 shadow-md bg-[#000]'>
        <div className='flex gap-2 cursor-pointer'>
          <img src={logo} alt="Logo" />
          <h1 className='flex text-2xl items-center gap-4'>Velvet Pour</h1>
        </div>
        <ul className='flex gap-10 text-xl'>
            {navLinks.map((link)=>(
                <li key={link.id}>
                    <a className='cursor-pointer' href={`#${link.id}`}>{link.title}</a>
                </li>
            ))}
        </ul>
    </div>
    </>
  )
}

export default Navbar
