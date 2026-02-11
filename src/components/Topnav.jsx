import React from 'react';

 import { CiFacebook, CiTwitter, CiInstagram, CiLinkedin } from "react-icons/ci";

function Topnav() {
    return (
      



    <div className="w-full bg-gray-100 border-b border-gray-200 text-[13px] text-gray-600">
      
      <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
        
     
        <div className=" left-part flex items-center space-x-4 ">
          <CiFacebook className="cursor-pointer hover:text-red-500   text-xl " />
          <CiTwitter className="cursor-pointer hover:text-red-500 text-xl " />
          <CiInstagram className="cursor-pointer hover:text-red-500 text-xl " />
          <CiLinkedin className="cursor-pointer hover:text-red-500  text-xl" />
          <CiFacebook className="cursor-pointer hover:text-red-500 text-xl " />
        </div>

      
        <div className="millieu-part text-gray-500">
          <p>Free shipping for standard order over $100</p>
        </div>

      
        <div className="right-part flex items-center space-x-6">
          
          <div className="">
            <p>fashe@example.com</p>
          </div>

          <div>
            <select className="bg-transparent outline-none cursor-pointer text-gray-600 ">
              <option className=' hover:bg-red-500'>USD</option>
              <option>EUR</option>
              <option>MAD</option>
            <option>USD</option>
              <option>EUR</option>
              <option>MAD</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};



export default Topnav;