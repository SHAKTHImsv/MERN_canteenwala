import React from 'react'
import briy from '../assets/mainc.jpg'
import {Link} from 'react-router-dom'
function MainClist() {
  return (
    <>
    <div className='flex flex-col items-center border-0 rounded-xl justify-center p-6 bg-amber-200 font-bold text-2xl'>
       <img src={briy} width="400px" height="400px" />
       <h1 className='mt-2'>Cucumber Cafe</h1>
       <Link to="/CucumberCafe" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>
    </div>
    <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
       <img src={briy} width="400px" height="400px" />
        <h1 className='mt-2'>Mustard Cafe</h1>
       <Link to="/MustardCafe" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>    
    </div>
    <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
       <img src={briy} width="400px" height="400px" />
        <h1 className='mt-2'>Saffron Cafe</h1>
       <Link  to="/SaffronCafe" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>      
    </div>
    <div className='flex flex-col items-center justify-center border-0 rounded-xl p-6 bg-amber-200 font-bold text-2xl'>
       <img src={briy} width="400px" height="400px" />
        <h1 className='mt-2'>Cinnamon Cafe</h1>
       <Link to="/CinnamonCafe" className='border-0 bg-red-600 text-white rounded-xl text-xl py-2 px-4 mt-4'>View Dishes</Link>       
    </div>

    </>
  )
}

export default MainClist