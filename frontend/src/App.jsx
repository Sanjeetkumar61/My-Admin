import React from 'react'
import {Routes, Route, BrowserRouter } from 'react-router-dom'
import Home from './pages/Home'
import AdminDashboard from './pages/AdminDashboard'
import WelcomePage from './pages/WelcomePage'
import LoginPage from './pages/LoginPage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
 
 const App = () => {
   return (
     <BrowserRouter> 
     <Navbar/>
       <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/admindashboard" element={<AdminDashboard/>} />
        <Route path="/welcome" element={<WelcomePage/>} />
        <Route path="/login" element={<LoginPage/>} />
       </Routes>
       <Footer/>
       
       
     </BrowserRouter>
   )
 }
 
 export default App
 