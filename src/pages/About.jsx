
import React from "react";
 import Navbar from '../components/Navbar';
import Topnav from '../components/Topnav';
import Footer from '../components/Footer';
import { Images } from "../constant";
function About() {
  return (
    <>
             <Topnav/>
           <Navbar/>
 

    <section className="bg-gray-100 py-24">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
        
      
        <div className="flex justify-center md:justify-start">
          <img
            src={Images.BigLookBookGirl}
            alt=""
            className="w-[380px] object-cover"
          />
        </div>

       
        <div>
          <h2 className="text-3xl  text-gray-800 mb-6">
            Our story
          </h2>

          <p className="text-gray-600  mb-6">
            Phasellus egestas nisi nisi, lobortis ultricies risus semper nec.
            Vestibulum pharetra ac ante ut pellentesque. Curabitur fringilla
            dolor quis lorem accumsan, vitae molestie urna dapibus.
            Pellentesque porta est ac neque bibendum viverra.
          </p>

          <p className="text-gray-600  mb-8">
            Vivamus lobortis magna ut interdum laoreet. Donec gravida lorem
            elit, quis condimentum ex semper sit amet. Fusce eget ligula magna.
          </p>

      
          <div className="border-l-4 border-gray-300 pl-6 text-gray-600 italic">
            <p className="mb-4">
              Creativity is just connecting things. When you ask creative
              people how they did something, they feel a little guilty because
              they didn't </p>

</div>   
</div>
</div>
</section>
           <Footer/>
            </>
    );
 }
 export default About ;