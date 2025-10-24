import React from 'react'
import FoodClist from '../components/FoodClist'

function FoodC() {
  return (
   <div className='flex flex-col items-center justify-center mt-2'>
      <h1 className='text-4xl font-bold'>Department Store</h1>
      <div className='grid grid-cols-2 gap-4 mt-4 p-6'>
        <FoodClist/>
      </div>
    </div>
  )
}

export default FoodC