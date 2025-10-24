import React from 'react'
import Form from '../components/Form'

function Contact() {
  return (
    <div className='flex flex-col items-center justify-center mt-4'>
        <h1 className='text-4xl font-bold'>Contact Us</h1>
    <div className='grid grid-cols-2 p-4 mt-6'>
       <div className='flex items-center justify-center'>
       <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7823.317032046809!2d77.82386038818436!3d11.359634055307067!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba9640247c497c7%3A0x2eca54419e3d9762!2sK.S.R%20Educational%20Institutions!5e0!3m2!1sen!2sin!4v1760451161994!5m2!1sen!2sin" width="450" height="400"  allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
       </div>
       <div className='flex flex-col items-center justify-center'>
        <Form/>
       </div>
    </div>
    </div>
  )
}

export default Contact