import React from 'react'
import hosc from '../assets/mainc.jpg'
import {Link} from 'react-router-dom'
function HostelClist() {
  return (
    <>
      <div className='flex flex-col items-center border-0 rounded-xl justify-center p-6 bg-amber-200 font-bold text-2xl'>
             <img src={hosc} width="400px" height="400px" />
             <h1 className='mt-2'>Marina Hostel Mess</h1>
             <Link to="/MarinaHostelMess" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>
          </div>
          <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
             <img src={hosc} width="400px" height="400px" />
              <h1 className='mt-2'>Himalayan Hostel Mess</h1>
             <Link to="/HimalayanHostelMess" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>    
          </div>
          <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
             <img src={hosc} width="400px" height="400px" />
              <h1 className='mt-2'>Neelagiri House Mess</h1>
             <Link to="/NeelagiriHostelMess" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>      
          </div>
          <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
             <img src={hosc} width="400px" height="400px" />
              <h1 className='mt-2'>Vivekanandha House Mess</h1>
             <Link to="/VivekanandhaHostelMess" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>       
          </div>
      
    </>
  )
}

export default HostelClist