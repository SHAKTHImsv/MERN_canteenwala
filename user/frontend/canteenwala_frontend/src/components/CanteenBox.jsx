import React from 'react'
import bri from '../assets/mainc.jpg'
import {Link} from 'react-router-dom'
function CanteenBox() {

  return (
    <>
      
        <div className='flex items-center bg-amber-200 justify-center flex-col bg- border-0 rounded-xl p-4'>
           <img src={bri} className='p-2'/>
           <Link to='/mainc' className='border-0 bg-red-600 text-white rounded-xl font-xl px-4 py-2 mt-4'>Main Canteen</Link>      
        </div>
        <div className='flex items-center bg-amber-200 justify-center flex-col bg- border-0 rounded-xl p-4'>
           <img src={bri} className='p-2'/>
           <Link to='/hostelc' className='border-0 bg-red-600 text-white rounded-xl font-xl px-4 py-2 mt-4'>Hostel Canteen</Link>      
        </div>
        <div className='flex items-center bg-amber-200 justify-center flex-col bg- border-0 rounded-xl p-4'>
           <img src={bri} className='p-2'/>
           <Link to='/foodc' className='border-0 bg-red-600 text-white rounded-xl font-xl px-4 py-2 mt-4'>West Mart</Link>      
        </div>
    </>
  )
}

export default CanteenBox