import { useState } from 'react'
import Footer from './components/Footer'
import './App.css'
import HomeLayout from './Layouts/HomeLayout'
import { Route,Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'
import AboutUs from './pages/AboutUs'

function App() {
  return (
   <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
      <Route path='/about' element={<AboutUs/>}/>
    </Routes>
   </>
  )
}

export default App
