import React from 'react';
import { Datajson } from '../constant';
import { Images } from '../constant';

function Ourblog() {

  return (
    <section className="bg-gray-100 py-20">
      
      <h2 className="text-center text-3xl font-semibold tracking-widest mb-14">
        OUR BLOG
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 px-6">

        {Datajson.map((blog) => (
          <div key={blog.id} className="space-y-5">

           
            <div className="overflow-hidden">
              <img
                src={Images[blog.img]}
                alt=""
                className="w-full h-[300px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

        
            <h3 className="text-lg font-medium text-gray-800 hover:text-black cursor-pointer">
              {blog.title}
            </h3>

         
            <p className="text-sm text-gray-500">
              by {blog.author} on {blog.date}
            </p>

         
            <p className="text-sm text-gray-500 leading-relaxed">
              {blog.desc}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Ourblog;
