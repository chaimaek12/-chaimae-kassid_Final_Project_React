import { useState } from 'react'
import Hero from './pages/Hero '
import { Routes, Route } from 'react-router-dom'
import Usernavbar from './components/Usernavbar'
import Forgetpassword from './components/Forgetpassword'
import Cancel from './components/Cancel'
import Creatacc from './components/Creatacc'
import Shopnow from './components/Shopnow'
import Shop from './pages/Shop'
import Contact from "./pages/Contact"
import Sale from "./pages/Sale"
import About from "./pages/About"
import Blog from "./pages/Blog"
import Feauturepages from "./pages/Feauturepages"
import { CartProvider } from './context/Cartcontex'

function App() {
  

  return (
    <>
     <CartProvider>
<Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/Usernavbar" element={<Usernavbar />} />
    <Route path="/Forgetpassword" element={<Forgetpassword/>} />
      <Route path="/Cancel" element={<Cancel/>} />
         <Route path="/Hero" element={<Hero/>} />
         <Route path="/Creatacc" element={<Creatacc/>} />
           {/* <Route path="/Shopnow" element={<Shopnow/>} /> */}
          <Route path="/shopnow" element={<Shopnow/>} />
           <Route path="/shop" element={<Shop/>} />
            <Route path="/Contact" element={<Contact/>} />
             <Route path="/About" element={<About/>} />
              <Route path="/Blog" element={<Blog/>} />
               <Route path="/Feauturepages" element={<Feauturepages/>} />
               <Route path="/Sale" element={<Sale/>} />
                 <Route path="/Shop" element={<Shop/>} />
               
              

         



</Routes>
</CartProvider> 
   
    </>
  )
}

export default App
