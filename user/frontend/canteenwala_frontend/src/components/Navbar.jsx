import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  
  return (
    <>
    <div className='flex itmes-center justify-between p-4 bg-linear-to-r from-yellow-300 to-orange-300 px-6 border-0 rounded-xl'>
        <div className='text-black font-2xl'>
            <h1><i className='font-bold text-2xl'>CanteenWala</i></h1>
        </div>
        <div className='flex items-center gap-6 text-lg font-bold'>
          <Link to="/" className="hover:text-red-600">Home</Link>
          <Link to="/menu" className="hover:text-red-600">Menu</Link>
          <Link to="/about" className="hover:text-red-600">About</Link>
          <Link to="/contact" className="hover:text-red-600">Contact</Link>
        </div>
        <div className='flex gap-6'>
            <Link to="/login" className='border-0 bg-red-600 px-4  rounded-lg text-white'>Login</Link>
            <Link to="/register" className='border-0 bg-red-600 px-4  rounded-lg text-white'>Sign Up</Link>
        </div>
    </div>
    <hr height="2px" />
    </>
  )
}

export default Navbar