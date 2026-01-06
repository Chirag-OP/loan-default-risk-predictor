import { useState } from 'react'
import './App.css'
import { useForm } from "react-hook-form"
import { Routes, Route } from "react-router-dom";
import Landing from './pages/landingPage'
import Predict from './pages/predict';
import Result from './pages/results';
function App() {
  
     
     return (
       <>
        <Routes>
         <Route path="/" element={<Landing />} />
         <Route path="/predict" element={<Predict />} />
         <Route path='/results' element={<Result/>}></Route>
         </Routes>
    </>
  )
}

export default App
