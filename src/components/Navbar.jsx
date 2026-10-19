import React from 'react'



const Navbar = () => {
  return (
    <div className="flex justify-between items-center p-4 bg-blue-500 text-white">
        <div className="logo">My_Password</div>
      <ul className="flex gap-4">
        <a href="/" className="hover:text-gray-300">Home</a>
        <a href="/about" className="hover:text-gray-300">About</a>
        <a href="/contact" className="hover:text-gray-300">Contact</a>
      </ul>
    </div>
  )
}

export default Navbar
