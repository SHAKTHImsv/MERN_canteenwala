import React from 'react'

function Box() {
  return (
    <div className='grid grid-cols-3 gap-4 mt-4 p-4'>
        <div className='bg-black text-white font-bold text-2xl p-4 rounded-xl'>
            <h1><span className='text-yellow-400'>5000 +</span> Reviews Obtained</h1>
        </div>
        <div className='bg-black text-white font-bold text-2xl p-4 rounded-xl'>
            <h1><span className='text-yellow-400'>5000 +</span> Reviews Obtained</h1>
        </div>
        <div className='bg-black text-white font-bold text-2xl p-4 rounded-xl'>
            <h1><span className='text-yellow-400'>5000 +</span> Reviews Obtained</h1>
        </div>
    </div>
  )
}

export default Box