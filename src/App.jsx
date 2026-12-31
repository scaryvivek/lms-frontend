import { useState } from 'react'
import Footer from './components/Footer'
import './App.css'
import HomeLayout from './Layouts/HomeLayout'
import { Route,Routes } from 'react-router-dom'
import Homepage from './pages/Homepage'

function App() {
  return (
   <>
    <Routes>
      <Route path='/' element={<Homepage/>}/>
    </Routes>
   </>
  )
}

export default App
