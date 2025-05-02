import React, { useState } from 'react';

const Hero = ({handleSearch}) => {
  const [searchText, setSearchText]= useState('')
  
    return (
        <div className='bg-gradient-to-b from-base-200 to-white py-6 lg:py-20 text-center px-4 mx-8 rounded-3xl border-white border-2 shadow '>
          <h1 className='lg:text-5xl text-2xl text-black font-bold'>Dependable Care, Backed by Trusted <br></br>Professionals.</h1>
          <p className='lg:text-lg text-sm my-4 text-gray-600'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br></br> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
          <form onSubmit ={(e)=>{
          handleSearch(e,searchText)
          setSearchText('')
        }}
        className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-10">
          <label className=" input flex items-center bg-white rounded-3xl px-4 py-3 shadow w-full sm:w-[450px] lg:w-[600px]">
          <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
         <g strokeLinejoin="round" strokeLinecap="round"strokeWidth="2.5" fill="none"stroke="currentColor" >
         <circle cx="11" cy="11" r="8"></circle>
         <path d="m21 21-4.3-4.3"></path>
         </g>
        </svg>
        

       
        <input value={searchText}
        onChange={e => setSearchText(e.target.value)}
        type="search" required placeholder="Search any doctor..." />
          </label>
          <button type='submit' className="btn  rounded-3xl text-lg hover:bg-blue-800 text-white bg-[#176AE5]">Search Now</button>
          </form>
       
          
          <div className='flex flex-col-reverse lg:flex-row gap-3 justify-center'>
            <img className='rounded-2xl lg:h-[350px] h-[180px] w-full lg:w-fit' src='https://i.ibb.co.com/G37jXRxG/banner-img-1.png'></img>
            <img className='rounded-2xl lg:h-[350px] h-[180px] lg:w-fit  w-full' src='https://i.ibb.co.com/FkZ0dG0r/05d88a27-79aa-41a2-84f5-91e5b5eb36ff.jpg'></img>
          </div>
        </div>
    );
};

export default Hero;