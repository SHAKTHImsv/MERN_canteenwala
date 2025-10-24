import React from 'react'
import chef from '../assets/chef1.png'
import Box from '../components/Box'
import {Link} from 'react-router-dom'
function Home() {
  return (
    <div className='grid grid-cols-2 p-2'>
    <div className='flex flex-col items-center justify-center h-screen p-4'>
         <h1 className='text-4xl font-bold mb-4'>Our Food, Our Quality, Our Pride</h1>
         <p className='text-lg text-justify'>"Good food is the foundation of genuine happiness. At Canteenwala, we serve more than just meals – we serve moments of joy."</p>
          <Box/>
         <Link to="/menu" className='border-0 bg-red-600 text-white rounded-xl font-xl px-4 py-2 mt-4'>Explore Menu Items</Link>
    </div>
    <div className='flex items-center justify-center h-screen'>
         <img src={chef} width="430px" height="430px" />
    </div>
    </div>
  )
}

export default Home