import React from 'react';
import CountUp from 'react-countup';

const BestService = () => {
    return (
        <div className='pb-7'>
           <div className='text-center'>
           <h1 className='text:xl lg:text-4xl font-bold py-2'>We Provide Best Medical Services</h1>
           <p className='text-[#0F0F0F60]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. </p>
           </div>
            <div className='grid grid-cols-2 mx-[60px] lg:grid-cols-4 gap-8 lg:mx-[180px] my-10'>
                <div className='bg-white rounded-2xl p-8'>
                <img src="https://i.ibb.co.com/hRsM1F4L/success-doctor.png"></img>
                <h1 className=' text-3xl lg:text-6xl font-bold'> <CountUp end={199} duration={400} useEasing={true} />+</h1>
                <p className='text-[#0F0F0F60] lg:text-2xl text-xl'>Total Doctors</p>
                </div>
            
           
                <div className='bg-white rounded-2xl p-8'>
                <img src="https://i.ibb.co.com/HpMQWn1b/success-review.png"></img>
                <h1 className=' text-3xl lg:text-6xl font-bold'> <CountUp end={467} duration={500} useEasing={true} />+</h1>
                <p className='text-[#0F0F0F60] lg:text-2xl text-xl'>TTotal Reviews</p>
              
            </div>
           
                <div className='bg-white rounded-2xl p-8'>
                <img src="https://i.ibb.co.com/kV2qqwTs/success-patients.png"></img>
                <h1 className=' text-3xl lg:text-6xl font-bold'> <CountUp end={1900} duration={200} useEasing={true} />+</h1>
                <p className='text-[#0F0F0F60] lg:text-2xl text-xl'>Patients</p>
                
             </div>
            
                <div className='bg-white rounded-2xl p-8'>
                <img src="https://i.ibb.co.com/d4SNrDkq/success-staffs.png"></img>
                <h1 className=' text-3xl lg:text-6xl font-bold'> <CountUp end={300} duration={400} useEasing={true} />+</h1>
                <p className='text-[#0F0F0F60] lg:text-2xl text-xl'>Total Stuffs</p>
                </div>
        </div>
            
           
        </div>
    );
};

export default BestService;