import React from 'react';
import { Link, NavLink } from 'react-router';
import { FaFacebook } from "react-icons/fa6";
import { BsTwitterX } from "react-icons/bs";
import { IoLogoLinkedin } from "react-icons/io5";
import { TiSocialYoutube } from "react-icons/ti";
const Footer = () => {
    return (
     
      <footer className="footer bg-white footer-horizontal footer-center text-base-content py-[50px]">
        
       <div className='flex mb-[-20px]'>
       <img className="h-9 w-9" src ="https://i.ibb.co.com/Nd3wRPyb/logo.png"></img>
       <Link to='/' className="text-3xl font-bold">DocTalk</Link>
       </div>
    <div className="text-center">
    <ul className="text-[#0F0F0F80] lg:text-lg font-medium menu menu-horizontal px-1">
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/'>Home</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/bookings'>My-Bookings</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/blogs'>Blogs</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/contacts'>Contact Us</NavLink></li>
    </ul>
    </div>
    <div className='min-w-8/12 h-[2px] bg-[#0F0F0F20] my-4'></div>

    <div className='flex gap-4 mt-[-30px]'>
  <a href="https://www.facebook.com/tasnim.arafat.796/" target="_blank" rel="noopener noreferrer">
    <FaFacebook className="text-blue-600" size={30} />
  </a>
  <a href="https://twitter.com/your-profile" target="_blank" rel="noopener noreferrer">
    <BsTwitterX className="text-white bg-black rounded-4xl p-1" size={30} />
  </a>
  <a href="https://www.linkedin.com/in/tasnim-arafat-b64a54357/" target="_blank" rel="noopener noreferrer">
    <IoLogoLinkedin className="text-blue-800" size={30} />
  </a>
  <a href="https://www.youtube.com/@tasnimarafat7265" target="_blank" rel="noopener noreferrer">
    <TiSocialYoutube className="text-red-600" size={35} />
  </a>
</div>
    </footer>
    );
};

export default Footer;