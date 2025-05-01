import React, { useEffect, useState } from 'react';
import { getAppointment, removeAppointment } from '../utils';
import { Link } from 'react-router';

const MyBookings = () => {
    const [displayCards, setDisplayCards] = useState([])
    useEffect(()=>{    
    const saveAppointment = getAppointment()
    setDisplayCards(saveAppointment)
},[]);
const handleCancel = (id) => {
    removeAppointment(id);
    const updated = displayCards.filter(card => card.id !== id);
    setDisplayCards(updated);
  };

    return (
       
<div>   
        <div className='py-5 px-4 lg:mx-[160px] mx-[60px]'>
            
{displayCards.length === 0 ? (
    
 <div className="text-center my-[100px]">
    <h1 className='font-extrabold text-2xl lg:text-4xl my-4'>You Have not Booked any Appointment yet</h1>
     <p className=" text-gray-500 my-3"> Our platform connects you with verified experienced doctors across various specialties-all at your convenience</p>
     <Link to={'/'} className="btn hover:bg-blue-800 btn-active btn-info bg-[#176AE5] text-white mt-6">Book an Appointment</Link>
    </div>
) : (
  <div className="space-y-6">
    <div>
        Recharts
     Visualize appointment fees using Recharts (as per Figma)
    Canceling appointments should update the chart
    If no appointments exist, do not show chart

         </div>
     <div className='text-center py-5'>
            <h1 className='text-3xl mb-4 font-bold'>  My Today Appointments </h1>
            <p className='mb-5 text-[#0F0F0F80]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
        </div> 
    {displayCards.map((card) => (
      <div key={card.id} className="rounded-2xl bg-white p-4 shadow-md">
        <div className="flex flex-col md:flex-row justify-between">
          <div>
            <h1 className="font-bold text-xl mb-2">{card.name}</h1>
            <p className="text-[#0F0F0F80]">{card.education} , 
            {card.speciality}</p>
          </div>
          <div className=" md:mt-0 text-right ">
            <p className="mt-3 text-[#0F0F0F80]">Appointment Fee:{card.fee} Taka + VAT</p>
          </div>
        </div>
        <div className="my-4 border-t border-dashed border-gray-300"></div>
        <button
          className="btn btn-outline btn-error rounded-3xl w-full"
          onClick={() => handleCancel(card.id)}
        >
          Cancel Appointment
        </button>
      </div>
    ))}
  </div>
)}
</div>
    </div> 
    );
};

export default MyBookings;
