

import { Images } from "../constant";
import { CartContext } from "../context/Cartcontex";

import React, { useContext, useState } from "react";


export default function ProductCarousel() {
  const { addToCart } = useContext(CartContext);
   
  const products = [
    { img: Images.Cards_01, title: "Boxy7 T-Shirt", price: "$20.00" },
    { img: Images.Cards_02, title: "Boxy6 T-Shirt", price: "$20.00" },
    { img: Images.Cards_03, title: "Boxy5 T-Shirt", price: "$20.00" },
    { img: Images.Cards_04, title: "Boxy4 T-Shirt", price: "$20.00" },
    { img: Images.Cards_05, title: "Boxy3 T-Shirt", price: "$20.00" },
    { img: Images.Cards_06, title: "Boxy2 T-Shirt", price: "$20.00" },
    { img: Images.Cards_01, title: "Boxy1 T-Shirt", price: "$20.00" },
    { img: Images.Cards_02, title: "Boxy0 T-Shirt", price: "$20.00" },
  ];

  const itemsPerSlide = 4;
  const totalSlides = Math.ceil(products.length / itemsPerSlide);

  const [slide, setSlide] = useState(0);

  const next = () => {
    setSlide((prev) => (prev + 1) % totalSlides);
  };

  const prev = () => {
    setSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };
   const handleAddToCart = () => {
    addToCart();      
        
  };

  return (
    <div className="relative max-w-7xl mx-auto py-16">

      
      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl text-gray-400 z-10"
      >
        ❮
      </button>

     
      <div className="overflow-hidden ">
        <div
          className="flex transition-transform duration-500"
          style={{ transform: `translateX(-${slide * 100}%)` }}
        >
          {[...Array(totalSlides)].map((_, slideIndex) => (
            <div key={slideIndex} className="flex w-full flex-shrink-0">
              {products
                .slice(
                  slideIndex * itemsPerSlide,
                  slideIndex * itemsPerSlide + itemsPerSlide
                )
                .map((product, i) => (
                  <div key={i} className="w-1/4 px-4 relative">
                    <img
                      src={product.img}
                      alt=""
                      className="w-full h-[400px] object-cover    "
                    />
                    <h3 className="mt-4 text-gray-700 text-sm">
                      {product.title}
                    </h3>
                    <h1   onClick={handleAddToCart} className=" absolute top-85  left-25 m-auto items-center bg-black text-white px-5 py-2 rounded-full  opacity-0 hover:opacity-100  ">add to cart </h1>
                    <p className="text-gray-500">{product.price}</p>
                  </div>
                ))}
            </div>
          ))}
        </div>
      </div>

      
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 text-3xl text-gray-400 z-10"
      >
        ❯
      </button>

    </div>
  );
}
