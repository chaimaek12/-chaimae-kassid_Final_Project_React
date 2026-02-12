import React, { useState } from 'react';
import { Images } from '../constant';
import { Link } from 'react-router-dom';
import Shopnow from './Shopnow';


function Carousel() {
  
 
  const [activeSlide, setActiveSlide] = useState(0);

  const prevSlide = () => {
    setActiveSlide(activeSlide === 0 ? 2 : activeSlide - 1);
  };

  const nextSlide = () => {
    setActiveSlide(activeSlide === 2 ? 0 : activeSlide + 1);
  };
    return (
   

    <div className="  flex flex-col justify-center items-center overflow-hidden">
      <div className=" w-full relative">

        {/* Container slides */}
        <div
          className="flex duration-500"
          // style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {/* Slide 1 */}
          <div className="flex-shrink-0 w-full rounded-lg overflow-hidden relative">
            <img src={Images.Carosel_01} alt="Slide 1" className="w-full h-150 object-cover relative  " />
            <div className='absolute right-150 top-50 text-white flex flex-col gap-5 z-50 pointer-events-auto'>
            <h1  className='m-auto   text-2xl  animate-bounce  ' >women collection 2018</h1>
            <h1  className=' text-6xl uppercase animate-bounce font-bold'>new arrivals</h1>
        <Link to="/shopnow"><button className=' m-auto items-center animate-bounce bg-white text-black px-5 py-2 rounded-full '>shop now</button></Link>  
            </div>
          </div>
         

          {/* Slide 2 */}
          <div className="flex-shrink-0 w-full  rounded-lg overflow-hidden relative">
            <img src={Images.Carosel_02} alt="Slide 2" className="w-full h-full object-cover" />
             <div className='absolute  right-150  top-50  text-white  flex flex-col gap-5 animate-bounce '>
            <h1  className='m-auto   text-2xl' >women collection 2018</h1>
            <h1  className=' text-6xl uppercase  font-bold'>new arrivals</h1>
 <Link to="/shopnow"><button className=' m-auto items-center animate-bounce bg-white text-black px-5 py-2 rounded-full '>shop now</button></Link>  
            </div>
          </div>

          {/* Slide 3 */}
          <div className="flex-shrink-0 w-full rounded-lg overflow-hidden relative  ">
            <img src={Images.Carosel_03} alt="Slide 3" className="w-full h-full object-cover" />
             <div className='absolute  right-150  top-50  text-white  flex flex-col gap-5  animate-bounce'>
            <h1  className='m-auto   text-2xl' >women collection 2018</h1>
            <h1  className=' text-6xl uppercase  font-bold'>new arrivals</h1>
 <Link to="/shopnow"><button className=' m-auto items-center animate-bounce bg-white text-black px-5 py-2 rounded-full '>shop now</button></Link>  
            </div>
          </div>
        </div>

        {/* Prev/Next Arrows */}
        <div className="absolute inset-0 flex pointer-events-none">
          <div className="flex items-center justify-start w-1/2 pointer-events-auto">
            <button
              onClick={prevSlide}
              className="bg-teal-100 text-teal-500 hover:text-orange-500 font-bold hover:shadow-lg rounded-full w-12 h-12 -ml-6 transition"
              aria-label="Previous Slide"
            >
              &#8592;
            </button>
          </div>
          <div className="flex items-center justify-end w-1/2 pointer-events-auto">
            <button
              onClick={nextSlide}
              className="bg-teal-100 text-black hover:text-orange-500 font-bold hover:shadow rounded-full w-12 h-12 -mr-6 transition"
              aria-label="Next Slide"
            >
              &#8594;
            </button>
          </div>
        </div>

        {/* Pagination Buttons */}
        <div className="absolute w-full flex items-center justify-center px-4 bottom-0">
          <button
            onClick={() => setActiveSlide(0)}
            className={`w-4 h-2 mt-4 mx-2 mb-0 rounded-full ${
              activeSlide === 0 ? "bg-black" : "bg-white"
            }`}
          ></button>
          <button
            onClick={() => setActiveSlide(1)}
            className={`w-4 h-2 mt-4 mx-2 mb-0 rounded-full ${
              activeSlide === 1 ? "bg-black" : "bg-white"
            }`}
          ></button>
          <button
            onClick={() => setActiveSlide(2)}
            className={`w-4 h-2 mt-4 mx-2 mb-0 rounded-full ${
              activeSlide === 2 ? "bg-black" : "bg-white"
            }`}
          ></button>
        </div>

      </div>
    </div>
  
    );
}

export default Carousel;