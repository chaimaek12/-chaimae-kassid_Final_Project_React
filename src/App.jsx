import { useState } from 'react'
import Hero from './pages/Hero '
import { Routes, Route } from 'react-router-dom'
import Usernavbar from './components/Usernavbar'
function App() {
  

  return (
    <>
<Routes>
  <Route path="/" element={<Hero />} />
  <Route path="/Usernavbar" element={<Usernavbar />} />
</Routes>
   
    </>
  )
}

export default App
