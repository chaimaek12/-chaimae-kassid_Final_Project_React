import React from 'react';
import{alloo} from "../constant"

function Avantfooter() {
    return (
     <section className="bg-white py-16 text-center">
  <h2 className="text-2xl font-bold mb-12">@ FOLLOW US ON INSTAGRAM</h2>

  <div className="flex justify-center items-center gap-12 flex-wrap">
    {alloo.map((item, index) => (
      <div
        key={index}
        className="flex flex-col items-center text-center relative px-6"
      >
        <h3 className="text-lg font-medium mb-2">{item.title}</h3>
        <p className="text-sm text-gray-500 italic">{item.subtitle}</p>

      
        {index < alloo.length - 1 && (
          <span className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 h-10 border-r border-gray-300"></span>
        )}
      </div>
    ))}
  </div>
</section>

    );
}

export default Avantfooter;