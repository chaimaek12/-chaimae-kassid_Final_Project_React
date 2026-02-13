import React from "react";
import { Images } from "../constant";
import { Link } from "react-router-dom";

function Gallerie() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 pl-90">
      
      <div className="grid grid-cols-5 grid-rows-5 gap-2 w-[10000px] h-[600px]">
        
        {/* div1 */}
        <div className="row-span-3 bg-red-300 flex items-center justify-center relative">
          <img src={Images.Cards_01} alt="" className="h-full w-full object-cover  " />
          <div className="absolute  top-80 left-10 bg-white pr-9 pl-9 pt-2 mb-2 items-center justify-center">
           <Link to="/Shop"><h1 className="text-center   m-auto  font-bold ">DRESSES</h1></Link> 
          </div>
        </div>

        {/* div2 */}
        <div className="col-start-1 row-start-4 bg-blue-300 flex items-center justify-center relative">
        <img src={Images.Cards_04} alt="" className="h-full w-full object-cover" />
         <div className="absolute  top-25 left-10 bg-white pr-4 pl-4 pt-2 mb-2 items-center justify-center">
          <Link to="/Shop"> <h1 className="text-center   m-auto  font-bold ">SUNGLASSES</h1></Link> 
          </div>
        </div>

        {/* div3 */}
        <div className="col-start-2 row-start-1 bg-green-300 flex items-center justify-center relative">
          <img src={Images.Cards_02} alt=""  className="h-full w-full object-cover" />
           <div className="absolute  top-22 left-10 bg-white pr-7 pl-7   items-center justify-center">
          <Link to="/Shop"> <h1 className="text-center   m-auto  font-bold ">WATCHES</h1></Link> 
          </div>
        </div>

        {/* div4 */}
        <div className="row-span-3 col-start-2 row-start-2 bg-yellow-300 flex items-center justify-center relative">
          <img src={Images.Cards_05} alt=""  className=" h-full  object-cover"/>
           <div className="absolute  top-80 left-10 bg-white pr-4 pl-4 pt-2 mb-2 items-center justify-center">
           <Link to="/Shop" ><h1 className="text-center   m-auto  font-bold ">FOOTERWEAR</h1></Link> 
          </div>
        </div>

        {/* div5 */}
        <div className="row-span-2 col-start-3 row-start-1 bg-purple-300 flex items-center justify-center relative">
          <img src={Images.Cards_03} alt="" className="h-full  w-full object-cover" />
           <div className="absolute  top-50 left-10 bg-white pr-15 pl-15 pt-2 mb-2 items-center justify-center">
           <Link to="/Shop"> <h1 className="text-center   m-auto  font-bold ">BAGS</h1></Link> 
          </div>
        </div>

        {/* div7 */}
        <div className="row-span-2 col-start-3 row-start-3 bg-pink-300 flex items-center justify-center relative">
          <img src={Images.Cards_06} alt=""  className="h-full w-full object-cover"/>
           <div className="absolute  top-50 left-10 bg-white pr-4 pl-4 pt-2 mb-2 items-center justify-center">
         <Link to="/Shop">  <h1 className="text-center   m-auto  font-bold ">ACCESSOIRIES</h1></Link> 
          </div>
        </div>

      </div>
    </div>
  );
}

export default Gallerie;
