import React from 'react'
import HostelClist from '../components/HostelClist'

function HostelC() {
  return (
    <div className='flex flex-col items-center justify-center mt-2'>
      <h1 className='text-4xl font-bold'>Hostel Canteen List</h1>
      <div className='grid grid-cols-2 gap-4 mt-4 p-6'>
        <HostelClist/>
      </div>
    </div>
  )
}

export default HostelC