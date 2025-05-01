import React from 'react';
import { Link } from 'react-router';
import Navbar from '../Components/Navbar';

const ErrorPage = () => {
    return (
        <div>
            <Navbar></Navbar>
        <div className='bg-white rounded-2xl py-12 text-center shadow-2xl mt-12 max-w-10/12 mx-auto'>
           <h1 className='text-2xl lg:text-4xl font-bold'>No Doctor Found!!</h1>
           <p className='text-gray-500'>No doctor Found with this registration No-</p>
           <p>⊕ BD-</p>
           <Link to={'/'} className="btn btn-active btn-info bg-[#176AE5] text-white mt-8 hover:bg-blue-800">View All Doctors</Link>
        </div>
        </div>
    );
};

export default ErrorPage;