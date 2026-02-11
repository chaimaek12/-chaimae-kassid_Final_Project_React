import React from 'react';
import { Link } from 'react-router-dom';

function Creatacc() {
    return (
      
        <div className="p-20 border border-gray-200">
  <h1 className="text-2xl  mb-4">Create Account</h1>
  <p className="text-gray-600 mb-6">
   Your Personal Details
  </p>
  
  <form className="space-y-5">
    <div>
      <label className=" text-sm mb-1" htmlFor="firstName">
        First Name
      </label>
      <input
        type="text"
        
        placeholder="First Name"
        className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 placeholder-gray-400 "
      />
    </div>
    <div>
      <label className=" text-sm font-medium mb-1" htmlFor="lastName">
        Last Name
      </label>
      <input
        type="text"
        
        placeholder="Last Name"
        className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 placeholder-gray-400 f"
      />
    </div>
    <div>
      <label className=" text-sm  mb-1" htmlFor="email">
        Email
      </label>
      <input
        type="email"
   
        placeholder="Email"
        className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 placeholder-gray-400 "
      />
    </div>
    <div>
      <label className="text-sm  mb-1" htmlFor="password">
        Password
      </label>
      <input
        type="password"
      
        placeholder="Password"
        className="w-full border border-gray-300 rounded px-3 py-2 text-gray-700 placeholder-gray-400 "
      />
    </div>
  </form>

  <div className="mt-6 flex items-center space-x-4">
    <button className="bg-black text-white px-6 py-3  hover:bg-gray-800">
      Create
    </button>
    <p className="text-gray-600">
      or    <Link to="/Hero"><span className=" hover:underline   hover:text-red-500">Return to store</span></Link>
    </p>
  </div>
</div>

    );
}

export default Creatacc;