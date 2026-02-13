import React from 'react';
import { Images } from '../constant';
import { Link } from 'react-router-dom';
function Beauty() {
    return (
    <div className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">

    
        <div className="relative  overflow-hidden">
          <img
            src={Images.LookBookGirl}
            alt=""
            className="w-full h-[450px] object-cover"
          />

       
          <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center">
            <h3 className="text-xl ">
              The Beauty
            </h3>

            <h1 className="text-5xl font-bold mt-2 ">
              LOOKBOOK
            </h1>

          <Link to="/Shop"><button  className="mt-6 border border-white px-6 py-2 text-sm  hover:bg-white hover:text-black transition duration-300">
              VIEW COLLECTION
            </button></Link>  
          </div>
        </div>

     
        <div className="bg-white flex flex-col items-center justify-center p-10">
          <img
            src={Images.Glasses}
            alt=""
            className="w-64 "
          />

          <h2 className="mt-6 text-gray-700 text-lg">
            Boxy2 T-Shirt with Roll Sleeve
          </h2>

          <p className="text-gray-500 mt-2">¥3,123</p>

         
          <div className="flex gap-4 mt-8">
            {[
              { value: "-2600", label: "days" },
              { value: "-22", label: "hrs" },
              { value: "-5", label: "mins" },
              { value: "-47", label: "secs" },
            ].map((item, index) => (
              <div
                key={index}
                className="border border-gray-300 px-4 py-3 text-center w-20"
              >
                <p className="text-lg font-medium text-gray-700">
                  {item.value}
                </p>
                <p className="text-sm text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
    );
}

export default Beauty;