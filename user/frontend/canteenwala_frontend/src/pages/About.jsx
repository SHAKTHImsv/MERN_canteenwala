import React from 'react'
import ksrce from '../assets/KSRCE.jpg'
function About() {
  return (
    <div className='flex flex-col items-center justify-center p-4 mt-2'>
       <h1 className='text-4xl font-bold mb-6 mt-4'>About KSR Canteen</h1>
     <img src={ksrce} className='w-[80%] border-0 rounded-xl h-100'/>
       <p className='text-xl text-justify mt-4 p-6'>
        Welcome to the KSR Canteen, a vibrant and lively place where students, faculty, and staff come together to enjoy delicious, nutritious, and affordable meals. Located within the heart of the K.S. Rangasamy College of Technology campus, our canteen is more than just a food stop – it’s a hub for socializing, relaxing, and recharging during your busy academic day. At KSR Canteen, we believe in serving quality food that fuels the body and mind. We offer a wide variety of meals and snacks that cater to the diverse tastes of our students and staff. Whether you're looking for a quick snack, a filling lunch, or a refreshing beverage, we have something for everyone. Our dedicated team is committed to providing hygienic, fresh, and healthy food options, with an emphasis on balancing taste and nutrition. From local Tamil Nadu delicacies to continental favorites, we ensure that every dish is prepared with care and quality ingredients.
       </p>
    </div>
  )
}

export default About