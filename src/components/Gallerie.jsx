import React from "react";
import { Images } from "../constant";

function Gallerie() {
  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 pl-90">
      
      <div className="grid grid-cols-5 grid-rows-5 gap-2 w-[10000px] h-[600px]">
        
        {/* div1 */}
        <div className="row-span-3 bg-red-300 flex items-center justify-center">
          <img src={Images.Cards_01} alt="" className="h-full w-full object-cover  relative" />
          <div className="absolute  bottom-1 ">
            <h1>alloo</h1>
          </div>
        </div>

        {/* div2 */}
        <div className="col-start-1 row-start-4 bg-blue-300 flex items-center justify-center">
        <img src={Images.Cards_04} alt="" className="h-full w-full object-cover" />
        </div>

        {/* div3 */}
        <div className="col-start-2 row-start-1 bg-green-300 flex items-center justify-center">
          <img src={Images.Cards_02} alt=""  className="h-full w-full object-cover" />
        </div>

        {/* div4 */}
        <div className="row-span-3 col-start-2 row-start-2 bg-yellow-300 flex items-center justify-center">
          <img src={Images.Cards_05} alt=""  className=" h-full  object-cover"/>
        </div>

        {/* div5 */}
        <div className="row-span-2 col-start-3 row-start-1 bg-purple-300 flex items-center justify-center">
          <img src={Images.Cards_03} alt="" className="h-full  w-full object-cover" />
        </div>

        {/* div7 */}
        <div className="row-span-2 col-start-3 row-start-3 bg-pink-300 flex items-center justify-center">
          <img src={Images.Cards_06} alt=""  className="h-full w-full object-cover"/>
        </div>

      </div>
    </div>
  );
}

export default Gallerie;
