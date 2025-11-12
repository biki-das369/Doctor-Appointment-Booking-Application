import React from 'react'
import Navbar from '../components/Navbar'
import DoctorCard from '../components/DoctorCard'
import { useDoctors } from "../context/DoctorContext";
import Hero from '../components/Hero'
import Footer from '../components/Footer'
const Home = () => {
    const { doctors } = useDoctors();
  return (
    <div>
      <Navbar />
      <Hero/>
      <h1 className='text-2xl font-bold text-indigo-600 mt-12  text-center'>Our Doctors</h1>
      <div className="flex flex-wrap w-full h-auto justify-center gap-2 mt-6">
        {doctors.map((doctor) =>{
            return(
                <DoctorCard key={doctor.id} doctor={doctor}/>
            )
        })}
    
      </div>
      <Footer/>
    </div>
  )
}

export default Home


