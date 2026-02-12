// import React from 'react';
// import { Images } from '../constant';
// import { motion } from "framer-motion"

// function Shopnow() {
//     return (
//         <div className='grid grid-cols-3  w-200  p-10  m-auto '>
//             <motion.div
//   initial={{ opacity: 0 }}
//   animate={{ opacity: 1 }}
//   transition={{ duration: 1 }}
// >
//   <h1>Hello Animation</h1>
// </motion.div>
//           <img src={Images.Shop_01} alt=""   className='  object-cover'  />
//           <img src={Images.Shop_02} alt=""  className='  object-cover' />
//           <img src={Images.Shop_03} alt=""   className='object-cover' />
//           <div className='  col-span-3  flex justify-center '>
//           <img src={Images.Shop_04} alt="" className='w-60' />
//           </div>
//         </div>
//     );
// }

// export default Shopnow;
import React from 'react';
import { Images } from '../constant';
import { motion } from "framer-motion";
import Navbar from './Navbar';

function Shopnow() {
  return ( <> 
  <Navbar/>
    <div className='grid grid-cols-3 gap-4 p-10 max-w-6xl mx-auto'>
      
     

      <div>
      <motion.img
        src={Images.Shop_01}
        alt=""
        className='w-full h-100 object-cover'
          whileHover={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <h1 className=' hover:text-red-500'  >Best Seller (8 items)</h1>
      </div>
      <div>
      <motion.img
        src={Images.Shop_02}
        alt=""
        className='w-full h-100 object-cover'
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      />
      <h1 className=' hover:text-red-500'>Featured ( 8 items)</h1>
      </div>
      <div>
      <motion.img
        src={Images.Shop_03}
        alt=""
        className='w-full h-100 object-cover'
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      />
      <h1 className=' hover:text-red-500'>Men (8 items)</h1>
      </div>

    
      <motion.div 
        className='col-span-3  flex flex-col  items-center mt-6 '
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <img src={Images.Shop_04} alt="" className='w-90 object-cover' />
        <h1 className=' hover:text-red-500'>Women(8items)</h1>
      </motion.div>
    

      
   
    </div>


    </>
  );
}

export default Shopnow;
