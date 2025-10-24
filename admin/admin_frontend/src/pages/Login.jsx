import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom'
function Login() {
  const [email,setEmail]= useState("")
  const [password,setPassword]= useState("")

function validate(e){
  const navigate=useNavigate();
    e.preventDefault()
    if(email != "" && password !=""){
      if(email=="ksr@gmail.com" && password=="12345"){
        
        navigate("/dashboard")
      }
    }
}


  return (
    <div className='flex items-center justify-center h-screen'>
      <form className='flex flex-col border-0 rounded-xl md:w-[30%] p-4 bg-amber-300'>
        <h1 className='text-3xl'>Login</h1>
        <label className='mt-2 mb-2'>Email</label>
        <input value={email} onChange={(e)=>{setEmail(e.target.value)}} type='email' required className='bg-white border-0 p-2 text-black rounded-xl' placeholder='Enter Your Email...' />
        <label className='mt-2 mb-2'>Password</label>
        <input type='password' value={password} onChange={(e)=>{setPassword(e.target.value)}} required className='bg-white border-0 p-2 text-black rounded-xl' placeholder='Enter Your Password...' />
        <button onClick={validate} className='bg-red-600 mt-4 mb-2 p-2 border-0 rounded-xl rounded-xl'>Log In</button>
      </form>
    
    </div>
  )
}

export default Login