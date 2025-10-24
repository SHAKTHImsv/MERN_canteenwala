import React from 'react'
import CanteenBox from '../components/CanteenBox'


function Menu() {
 
  return (
    <div className='flex flex-col items-center justify-between mt-4'>
        <h1 className='text-4xl font-bold'>Select Your Canteen</h1>
    <div className='grid grid-cols-3 gap-6 p-4 mt-8'>
        <CanteenBox/>
    </div>
    </div>
  )
}

export default Menu