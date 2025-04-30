import React from 'react';
import DoctorCard from './DoctorCard';

const CardContainer = ({cards}) => {
    console.log(cards)
    return (
       <div className='py-12 lg:mx-[160px]'>
        <div className='text-center'>
        <h1 className=' text-2xl lg:text-4xl font-bold py-4'>
        Our Best Doctors
        </h1>
        <p className='text-sm lg:text-lg text-[#0F0F0F80] py-2'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br></br>routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
        </div>
        <div>
        <div className='py-5 '>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8'>
            {
                cards.map(card => (
                    <DoctorCard key={card.id} card={card} />
                ))
            }
            </div>
            <div className='text-center'>
            <button className="btn btn-info rounded-3xl text-white bg-[#176AE5] ">View All Doctors</button>
            </div>
        </div>
        </div>
       </div>
    );
};

export default CardContainer;