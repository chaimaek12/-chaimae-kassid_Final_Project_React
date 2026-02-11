import { useState } from 'react'
import Hero from './pages/Hero '
import { Routes, Route } from 'react-router-dom'
import Usernavbar from './components/Usernavbar'
import Forgetpassword from './components/Forgetpassword'
import Cancel from './components/Cancel'
import Creatacc from './components/Creatacc'
function App() {
  

  return (
    <>
<Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/Usernavbar" element={<Usernavbar />} />
    <Route path="/Forgetpassword" element={<Forgetpassword/>} />
      <Route path="/Cancel" element={<Cancel/>} />
         <Route path="/Hero" element={<Hero/>} />
         <Route path="/Creatacc" element={<Creatacc/>} />

</Routes>
   
    </>
  )
}

export default App
