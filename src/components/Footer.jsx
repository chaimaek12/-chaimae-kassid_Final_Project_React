import React from 'react';
import { FaFacebookF, FaTwitter, FaPinterestP, FaGooglePlusG, FaInstagram } from "react-icons/fa";


function Footer() {
    return (
       <footer className="bg-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        
     
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          
         
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">
              GET IN TOUCH
            </h3>

            <p className="text-gray-600 text-sm leading-6 mb-6">
              Any questions? Let us know in store at 8th floor, 379 Hudson St,
              New York, NY 10018 or call us on (+1) 96 716 6879
            </p>

            <div className="flex space-x-4 text-gray-500">
              <FaFacebookF className="hover:text-black cursor-pointer transition" />
              <FaTwitter className="hover:text-black cursor-pointer transition" />
              <FaPinterestP className="hover:text-black cursor-pointer transition" />
              <FaGooglePlusG className="hover:text-black cursor-pointer transition" />
              <FaInstagram className="hover:text-black cursor-pointer transition" />
            </div>
          </div>

         
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">
              CATEGORIES
            </h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">Men</li>
              <li className="hover:text-black cursor-pointer">Women</li>
              <li className="hover:text-black cursor-pointer">Dresses</li>
              <li className="hover:text-black cursor-pointer">Sunglasses</li>
            </ul>
          </div>

        
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">
              LINKS
            </h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">Search</li>
              <li className="hover:text-black cursor-pointer">About Us</li>
              <li className="hover:text-black cursor-pointer">Contact Us</li>
              <li className="hover:text-black cursor-pointer">Returns</li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">
              HELP
            </h3>
            <ul className="space-y-3 text-gray-600 text-sm">
              <li className="hover:text-black cursor-pointer">Track Order</li>
              <li className="hover:text-black cursor-pointer">Returns</li>
              <li className="hover:text-black cursor-pointer">Shipping</li>
              <li className="hover:text-black cursor-pointer">FAQs</li>
            </ul>
          </div>

        
          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6">
              NEWSLETTER
            </h3>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full border-b border-gray-300 bg-transparent py-2 text-sm focus:outline-none focus:border-black"
            />

            <button className="mt-6 bg-black text-white px-8 py-3 rounded-full text-sm tracking-wider hover:bg-gray-800 transition">
              SUBSCRIBE
            </button>
          </div>

        </div>

        
        <div className="mt-16 text-center text-gray-500 text-sm">
          Copyright © 2022 Shopify Theme Developed by
          <span className="text-gray-700"> MassTechnologist </span>
          All rights reserved.
        </div>

      </div>
    </footer>
    );
}

export default Footer;