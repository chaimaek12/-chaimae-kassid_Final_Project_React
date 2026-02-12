import React from 'react';
import { TbUserSquareRounded  } from "react-icons/tb";
import { MdOutlineShoppingBag } from "react-icons/md";
import { Link } from 'react-router-dom';
import Usernavbar from './Usernavbar';

function Navbar() {
    return (
     
           <nav className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

    
        <div className="logo text-3xl font-bold text-gray-900">
          <h1>
            Fashe<span className="text-red-500">.</span>
          </h1>
        </div>

        
        <div className=" space-x-8 menu text-gray-700 font-medium">
          <a href="/Hero" className="hover:underline">Home</a>
          <a href="/Shop" className="hover:underline ">Shop</a>
          <a href="/Sale" className="hover:underline ">Sale</a>
          <a href="/Feauturepages" className="hover:underline ">Features</a>
          <a href="/Blog" className="hover:underline ">Blog</a>
          <a href="/About" className="hover:underline ">About</a>
          <a href="/Contact" className="hover:underline">Contact</a>
        </div>

      
        <div className="flex items-center space-x-4 text-2xl text-gray-700">
            <Link to="/Usernavbar"> <TbUserSquareRounded /></Link>
      
          <MdOutlineShoppingBag />
        </div>

       
      </div>

   
      
       
   
    </nav>
    );
}

export default Navbar;