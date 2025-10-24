import React from 'react'
import {Link} from 'react-router-dom'
function Login() {
  return (
     <div className='flex items-center justify-center h-screen'>
       <form className='flex flex-col md:w-[40%] bg-amber-200 border-0 rounded-xl p-4'>
        <label className='mb-4 text-black'>Email : </label>
        <input type='email' required placeholder='Enter your email...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <label className='mb-4 text-black'>Password : </label>
        <input type='password' required placeholder='Enter your Password...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <Link to="/" className='bg-red-600 text-center text-white px-2 mt-2 mb-2 p-2 rounded-xl'>Login</Link>
        <h5 className='text-lg'>New one ? <Link to="/register" className='text-blue-900'>Register</Link> </h5>
       </form>
    </div>
  )
}

export default Login