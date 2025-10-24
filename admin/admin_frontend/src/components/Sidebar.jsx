import React from 'react'
import { Link } from 'react-router-dom'
function Sidebar() {
  return (
    <div className='flex items-center justify-between p-4 border-r-2'>
        <button className='p-2 text-black border-1 rounded-xl mt-2 mb-2'>View Orders</button>
        <Link to="/queries" className='p-2 text-black text-center border-1 rounded-xl mt-2 mb-2'>View Queries</Link>
        <Link to="/order" className='p-2 text-black text-center border-1 rounded-xl mt-2 mb-2'>Add Items</Link>
        <Link to='/menu' className='p-2 text-black border-1 rounded-xl mt-2 mb-2'>View Items</Link>
    </div>
  )
}

export default Sidebar