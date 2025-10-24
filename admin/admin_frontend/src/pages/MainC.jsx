import React from 'react'
import MainClist from '../components/MainClist'

function MainC() {
  return (
    <div className='flex flex-col items-center justify-center mt-2'>
      <h1 className='text-4xl font-bold'>Main Canteen List</h1>
      <div className='grid grid-cols-2 gap-4 mt-4 p-6'>
        <MainClist/>
      </div>
    </div>
  )
}

export default MainC