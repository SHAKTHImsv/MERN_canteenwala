import React from 'react'
import {Link} from 'react-router-dom'
function Register() {
  return (
    <div className='flex items-center justify-center h-screen'>
       <form className='flex flex-col md:w-[40%] bg-amber-200 border-0 rounded-xl p-4'>
        <label className='mb-4 text-black'>Name : </label>
        <input type='text' required placeholder='Enter your name...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <label className='mb-4 text-black'>College : </label>
        <select className='text-black bg-white border-1 rounded-xl p-2 mb-2'>
            <option name="college">KSRCT</option>
            <option name="college">KSRCE</option>
            <option name="college">KSRIET</option>
        </select>
        <label className='mb-4 text-black'>Mobile no : </label>
        <input type='number' required placeholder='Enter your Mobile Number...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <label className='mb-4 text-black'>Email : </label>
        <input type='email' required placeholder='Enter your email...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <label className='mb-4 text-black'>Password : </label>
        <input type='password' required placeholder='Enter your Password...' className='text-black bg-white border-1 rounded-xl p-2 mb-2' />
        <Link to="/login" className='bg-red-600 text-center text-white px-2 mt-2 mb-2 p-2 rounded-xl'>Register</Link>
        <h5 className='text-lg'>Aldready have an account ? <Link to="/login" className='text-blue-900'>Login</Link> </h5>
       </form>
    </div>
  )
}

export default Register