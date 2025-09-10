import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Common/Header'
import Footer from './Common/Footer'
import Home from './Pages/Home'
import About from './Pages/About'
import FAQ from './Pages/FAQ'
import Contact from './Pages/Contact'
import WhyUS from './Pages/WhyUS'
import Survices from './Pages/Survices'
import Gallery from './Pages/Gallery'

function App() {

  
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/survice' element={<Survices/>}/>
      <Route path='/faq' element={<FAQ/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/chooseUs' element={<WhyUS/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
