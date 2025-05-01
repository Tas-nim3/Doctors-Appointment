import React from 'react';
import { Link, NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className="navbar lg:px-[160px] px-5 bg-base-200 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className=" menu menu-sm dropdown-content bg-base-100  z-1 mt-3 w-52 p-2 shadow">
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/'>Home</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')}to='/bookings'>My-Bookings</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/blogs'>Blogs</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/contacts'>Contact Us</NavLink></li>
      </ul>
    </div>
    <img className="h-9 w-9 mr-2" src ="https://i.ibb.co.com/Nd3wRPyb/logo.png"></img>
    <Link to='/' className="text-3xl font-bold">DocTalk</Link>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="text-[#0F0F0F80] text-lg font-medium menu menu-horizontal px-1">
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/'>Home</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/bookings'>My-Bookings</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/blogs'>Blogs</NavLink></li>
      <li><NavLink className={({isActive}) => (isActive?'border-black  border-b-2 text-black': '')} to='/contacts'>Contact Us</NavLink></li>
    </ul>
  </div>
  <div className="navbar-end ">
    <a className="btn text-lg hover:bg-blue-800 rounded-3xl  text-white bg-[#176AE5]">Emergency</a>
  </div>
</div>
    );
};

export default Navbar;