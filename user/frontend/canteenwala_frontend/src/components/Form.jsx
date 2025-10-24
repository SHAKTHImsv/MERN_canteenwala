import React from 'react'
import { useState } from 'react'

function Form() {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [message,setMessage]=useState("")
  const [item,setItem]=useState([])
  const apiurl="http://localhost:3000"

  function addDetail(e){
    e.preventDefault()
    if(name != "" && email!="" && message != ""){
      fetch(`${apiurl}/contact`,{
        method: 'POST',
        headers:{
          "Content-type": "application/json"
        },
        body:JSON.stringify({name,email,message})
      }).then(res=>res.json())
      .then((newitem)=>{
        setItem([...item,newitem])
        setName("")
        setEmail("")
        setMessage("")
      })
      
    }
  }


  return (
    <>
    <form className='flex flex-col w-140 bg-black text-white p-4 border-0 rounded-xl'>
        <label htmlFor="name" className='mb-2'>Name</label>
        <input value={name} onChange={(e)=>setName(e.target.value)} className='px-2 py-2 text-black bg-white mb-2' type="text" placeholder='Enter Your Name...' />
        <label htmlFor="email" className='mb-2'>Email</label>
        <input value={email} onChange={(e)=>setEmail(e.target.value)} className='px-2 py-2 text-black bg-white mb-2' type="email" placeholder='Enter Your E-mail...' />
        <label htmlFor="message" className='mb-2'>Message</label>
        <textarea value={message} onChange={(e)=>setMessage(e.target.value)} rows="5" placeholder='Enter your queries here...' className='bg-white text-black border-0 rounded-xl p-2 mb-2'/>
        <button onClick={addDetail} className='border-0 bg-red-600 text-white rounded-xl font-xl px-4 py-2 mt-4'>Submit</button>      
    </form>
    </>
  )
}

export default Form