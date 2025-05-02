import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import { BsExclamationCircle } from "react-icons/bs";
import { addAppointment } from '../utils';

const DoctorDetails = () => {
    const data = useLoaderData();
    const { id } = useParams();

     if (!/^\d+$/.test(id)) {
      return <div className='bg-white rounded-2xl py-12 pt-[50px] text-center shadow-2xl  max-w-10/12 mx-auto'>
      <h1 className='text-2xl lg:text-4xl font-bold'>No Doctor Found!!</h1>
      <p className='text-gray-500'>No doctor Found with this registration No-</p>
      <p>⊕ BD-{location.pathname.slice(1)}</p>
      <Link to={'/'} className="btn btn-active btn-info bg-[#176AE5] text-white mt-8 hover:bg-blue-800">View All Doctors</Link>
      </div>
        }

const singleCard = data.find(card => card.id === parseInt(id));

if (!singleCard) {
    return  <div className='bg-white rounded-2xl py-12 pt-[50px] text-center shadow-2xl  max-w-10/12 mx-auto'>
               <h1 className='text-2xl lg:text-4xl font-bold'>No Doctor Found!!</h1>
               <p className='text-gray-500'>No doctor Found with this registration No-</p>
               <p>⊕ BD-{location.pathname.slice(1)}</p>
               <Link to={'/'} className="btn btn-active btn-info bg-[#176AE5] text-white mt-8 hover:bg-blue-800">View All Doctors</Link>
            </div>

  }

    
    const {
        image,
        name,
        education,
        speciality,
        registrationNumber,
        workplace,
        fee,
        availability,
    } = singleCard || {};

    const handleAppointment = (card) => {
        addAppointment(card)
      
    }
    

    return (
        <div className='py-4'>
          
            <div className='bg-white rounded-2xl mx-[60px] lg:mx-[180px] my-10 text-center py-10 px-5'>
            <h1 className='text-3xl font-bold mb-6'>Doctor’s Profile Details</h1>
            <p className='text-[#14141470] text-lg mb-6' >Welcome to your trusted healthcare partner. Below you'll find detailed information about the doctor, including qualifications, experience, specialization, availability. <br></br>Whether you’re looking for a regular checkup or expert advice, this professional is here to provide compassionate and effective care tailored to your needs.</p>
            </div>

            <div className='bg-white rounded-2xl mx-6 lg:mx-[180px] my-10 py-8 px-10 flex flex-col md:flex-row gap-10 items-center md:items-start shadow '>
                <img className='rounded-xl lg:w-[440px] h-[280px] w-[260px] lg:h-[360px] object-cover' src={image} alt={name} />
                <div className='text-left'>
                    <h2 className=' text-2xl lg:text-4xl font-bold mb-2'>{name}</h2>
                    <p className='text-gray-500 text-lg'>{education}</p>
                    <p className='text-gray-500 text-lg'>{speciality}</p>

                    <div className="mt-4">
                        <p className='text-gray-500 text-lg'>Working at</p>
                        <h3 className='font-semibold text-lg'>{workplace}</h3>
                    </div>

                   <div className="w-full">
                   <hr className="border-t border-dashed border-gray-300 w-full my-4" />
                   </div>

                    <p className='text-sm text-gray-500'>Ⓡ  Reg No: {registrationNumber}</p>

                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <h3 className='font-semibold mb-2 text-lg'>Availability</h3>
                    <div className='flex gap-2 flex-wrap'>
                        {availability?.map((day, index) => (
                            <button key={index} className="btn btn-soft btn-warning rounded-full border-amber-100"> {day} </button>
                           
                        ))}
                    </div>

                    <div className='mt-4'>
                        <p className='text-sm text-black font-semibold'>Consultation Fee: <span className='text-blue-600 font-semibold'>Taka : {fee}</span> (Incl. VAT) <span className='text-blue-400  cursor-pointer '>Per consultation</span></p>
                    </div>
                </div>
            </div>

            <div className='bg-white rounded-2xl mx-[60px] lg:mx-[180px] my-10 py-10 px-5'>
             <h1 className='font-bold text-2xl my-3 text-center'>Book an Appointment </h1>
             <div className="border-[#0F0F0F20] border-1 border-dashed "></div>
            <div className='flex justify-between my-2'>
            <h2 className='text-xl font-semibold'>Availability</h2>
            {availability?.includes(new Date().toLocaleString('en-US', { weekday: 'long' })) ? (
  <button className="btn btn-soft btn-success rounded-3xl border-green-200 text-green-500">
    Doctor Available Today
  </button>
   ) : (
  <button className="btn btn-soft btn-error rounded-3xl border-red-200 text-red-500">
    Not Available Today
  </button>
   )}
            </div>
             <div className="border-[#0F0F0F10] border-1  "></div>
             <div className='p-2 text-sm w-fit rounded-3xl my-3 px-12 bg-[#FFA00010] text-[#FFA000] flex gap-1'><BsExclamationCircle size={15} className='mt-1' />Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</div>
            <div>
            <Link to={'/bookings'} onClick={() => handleAppointment(singleCard)} className="btn btn-outline btn-info rounded-3xl w-full my-3 bg-[#176AE5] text-white">Book Appointment Now</Link>
            </div>
            </div>
        </div>
    );
};

export default DoctorDetails;
