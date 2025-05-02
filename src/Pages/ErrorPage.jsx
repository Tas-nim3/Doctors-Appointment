import React from 'react';
import { Link} from 'react-router-dom';
import Navbar from '../Components/Navbar';


const ErrorPage = () => {
  
    return (
        <div>
            <Navbar></Navbar>
            <div className='text-center bg-base-300 py-[160px] '>
           <img className='rounded-2xl  mx-auto' src="https://i.ibb.co.com/jkndbsZw/istockphoto-1404059706-612x612.jpg"></img>
            <h1 className='text-4xl font-extrabold text-pink-400'>404-Page Not Found</h1>
            <p className='my-2'>Oops!The page you're looking for doesn't exist.</p>
            <Link to={'/'} className="btn btn-active btn-info hover:bg-blue-800 bg-[#176AE5] text-white mt-6">Go Back Home</Link>
           </div>
        </div>
    );
};

export default ErrorPage;