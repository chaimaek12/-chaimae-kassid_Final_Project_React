// import React from 'react';
// import { useContext } from 'react';
// import { Images } from '../constant';
// function Cardproduct() {
//    const products = [
//        { img: Images.Cards_01},
//        { img: Images.Cards_02},
//        { img: Images.Cards_03 },
//        { img: Images.Cards_04 },
//        { img: Images.Cards_05 },
//        { img: Images.Cards_06 },
//        { img: Images.Cards_01 },
//        { img: Images.Cards_02  },
//      ];
//     return (
//         <div>
//            <div key={i} className="w-1/4 px-4 relative">
//                     <img
//                       src={product.img}
//                       alt=""
//                       className="w-full h-[400px] object-cover    "
//                     />
//                     <h3 className="mt-4 text-gray-700 text-sm">
//                       {product.title}
//                     </h3>
//                     <h1 className=" absolute top-85  left-25 m-auto items-center bg-black text-white px-5 py-2 rounded-full  opacity-0 hover:opacity-100  ">add to cart </h1>
//                     <p className="text-gray-500">{product.price}</p>
//                   </div>
//         </div>
//     );
// }

// export default Cardproduct;
import React, { useContext, useState } from "react";
import { Images } from "../constant";
import Modal from "./Modal";
import { CartContext } from "../context/Cartcontex";

function Cardproduct() {
  const { addToCart } = useContext(CartContext);
  const [open, setOpen] = useState(false);

  const products = [
    { img: Images.Cards_01, title: "Product 1", price: "$20" },
    { img: Images.Cards_02, title: "Product 2", price: "$25" },
    { img: Images.Cards_03, title: "Product 3", price: "$30" },
    { img: Images.Cards_04, title: "Product 4", price: "$35" },
    { img: Images.Cards_05, title: "Product 5", price: "$40" },
    { img: Images.Cards_06, title: "Product 6", price: "$50" },
    { img: Images.Cards_01, title: "Product 7", price: "$22" },
    { img: Images.Cards_02, title: "Product 8", price: "$28" },
  ];

  const handleAddToCart = () => {
    addToCart();      // badge katzid f navbar
    setOpen(true);    // modal katban
  };

  return (
    <div className="flex flex-wrap pl-4">
      {products.map((product, i) => (
        <div key={i} className="w-1/4 p-4 relative group">
          <img
            src={product.img}
            alt={product.title}
            className="w-full h-[100px] object-cover"
          />

          {/* Button Add to cart */}
          <h1
            className="absolute bottom-20 left-1/2 -translate-x-1/2 
                       bg-black text-white px-5 py-2 rounded-full
                       opacity-0 group-hover:opacity-100 
                       transition-opacity duration-300"
            onClick={handleAddToCart}
          >
            Add to cart
          </h1>

          {/* Modal */}
          <Modal
            isOpen={open}
            onClose={() => setOpen(false)}
            productName={product.title}
          />

          <h3 className="mt-4 text-gray-700 text-sm">
            {product.title}
          </h3>

          <p className="text-gray-500">
            {product.price}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Cardproduct;


