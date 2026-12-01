import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from './component/Navbar'
import Login from './pages/Login'
import Register from './Register'
import Allstudent from './pages/AllStudent'
import Home from './pages/Home'
import { Route,Routes } from 'react-router-dom'
import StudentDetail from './pages/StudentDetail'
import Counter from './component/Counter'

function Apps(){

  return(
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/signin" element={<Login/>}/>
        <Route path="/signup" element={<Register/>}/>
        <Route path="/all-students" element={<Allstudent/>}/>
        <Route path='/student-details' element = {<StudentDetail/>}/>
      </Routes>
      <Counter/>
    
   
    </>
    
  )
  
}

export default Apps
