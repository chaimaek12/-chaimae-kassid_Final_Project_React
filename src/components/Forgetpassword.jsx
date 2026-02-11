import React from 'react';
import { Link } from 'react-router-dom';
import Cancel from './Cancel';

function Forgetpassword() {
    return (
           <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10">
      
    
      <div className="flex-1 border border-gray-200 p-8">
           <h1 className="text-2xl mb-2">New Customer</h1>
           <p className="text-gray-500 mb-6">Register Account</p>
           <p className="text-gray-600 mb-8 ">
             By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
           </p>
          <Link to="/Creatacc"><button className="bg-black text-white px-6 py-3 ">
             Continue
           </button></Link> 
         </div>
         
      
   

      <div className="flex-1 border border-gray-200 p-8">
        <h1 className="text-2xl  mb-2">Returning Customer</h1>
        <p className="text-gray-500 mb-6">I am a returning customer</p>
           <h1 className="text-2xl  mb-2">Reset your password</h1>
             <p className="text-gray-500 mb-6">We will send you an email to reset your password.</p>
        
        <form className="">
          <div>
            <label  className="block text-sm  mb-1">Email</label>
            <input
              type="email"
              
              className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 placeholder-gray-400 "
              placeholder="Email"
            />
          </div>
         
       
          <div className="flex items-center space-x-4 mt-4">
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 "
            >
              SUBMIT
            </button>
            <p className="text-gray-600  ">or  <Link to="/Cancel"><span  className=' hover:text-red-500'>cancel</span></Link>   </p>
          </div>
        </form>
      </div>



    </div>
    );
}

export default Forgetpassword;
