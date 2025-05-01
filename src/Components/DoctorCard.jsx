import React from 'react';
import { Link } from 'react-router';

const DoctorCard = ({card }) => {
    const{name, image,education,experience,registrationNumber,id}=card || {}
    return (
        <div>
<div className='bg-white rounded-2xl'>
<div className='flex justify-center pt-8'>
<img className=' rounded-2xl  w-[85%] lg:h-[250px] ' src={image}></img>
</div>
<div className='px-8 pb-8'>
<div className='my-3'>
<button className="btn btn-soft btn-success rounded-3xl border-1 border-green-200 mr-2">Available</button>
<button className="btn btn-soft btn-info rounded-3xl border-1 border-blue-200">{experience}</button>

</div>
<div className='my-2'>
    <h1 className='font-bold text-xl lg:text-2xl '> {name}</h1>
    <p className='text-lg text-[#0F0F0F80]'>{education}</p>
</div>
<div className="border-[#0F0F0F20] border-1 border-dashed "></div>
<div className='text-lg text-[#0F0F0F80] '>
Ⓡ Reg No: {registrationNumber}
</div>
<div className='my-2'>
<Link to={`/details/${id}`}><button className="btn btn-outline btn-info rounded-3xl w-full">View Details</button></Link>
</div>
</div>
</div>
        </div>
    );
};

export default DoctorCard;