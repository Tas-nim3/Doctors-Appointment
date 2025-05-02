import React, { useEffect, useState } from 'react';
import { getAppointment, removeAppointment } from '../utils';
import { Link } from 'react-router';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell
  } from 'recharts';
  const getPath = (x, y, width, height) => (
    `M${x},${y + height}
     C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2}, ${y}
     C${x + width / 2},${y + height / 3} ${x + 2 * width / 3},${y + height} ${x + width}, ${y + height}
     Z`
  );
  const TriangleBar = (props) => {
    const { fill, x, y, width, height } = props;
    return <path d={getPath(x, y, width, height)} stroke="none" fill={fill} />;
  };
  
  const COLORS = ['#176AE5', '#FF8C42', '#00B894', '#E17055', '#6C5CE7', '#00CEC9'];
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
  
  const chartData = displayCards.map((card, index) => ({
    name: card.name,
    fee: parseFloat(card.fee) || 0,
    fill: COLORS[index % COLORS.length]  
  }));

    return (
       
<div>   
        <div className='py-5 px-4 lg:mx-[160px] mx-6'>
            
{displayCards.length === 0 ? (
    
 <div className="text-center my-[100px]">
    <h1 className='font-extrabold text-2xl lg:text-4xl my-4'>You Have not Booked any Appointment yet</h1>
     <p className=" text-gray-500 my-3"> Our platform connects you with verified experienced doctors across various specialties-all at your convenience</p>
     <Link to={'/'} className="btn hover:bg-blue-800 btn-active btn-info bg-[#176AE5] text-white mt-6">Book an Appointment</Link>
    </div>
) : (
  <div className="space-y-6">
    <div>
    {chartData.length > 0 && (
              <div className="bg-white rounded-xl p-4 shadow-md">
              
                <ResponsiveContainer width="100%" height={500}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 1800]}
                     ticks={[0, 200, 400, 600, 800, 1000, 1200, 1400, 1600, 1800]}  />
                    <Tooltip />
                    <Bar
                      dataKey="fee"
                      shape={<TriangleBar />}
                     
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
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
