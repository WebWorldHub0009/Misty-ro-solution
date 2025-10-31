import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import ModernNavbar from './components/Navbar'
import Footer from "./components/Footer"
import About from './pages/About'
import Contact from './pages/Contact'
import ServiceDetailPage from './pages/ServiceDetail'
import Products from './pages/Products'

import FloatingButtons from "./components/FloatingButtons"
import ScrollToTop from './components/ScrollToTop'
import Gallery from './pages/Gallery'
import PrivacyPolicy from './pages/Privacy'
import Certificates from './pages/Certificates'

const App = () => {
  return (
    <BrowserRouter>
    <ScrollToTop/>
    <ModernNavbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/gallery' element={<Gallery/>}/>
      <Route path='/services/:route' element={<ServiceDetailPage/>}/>
       <Route path='/contact' element={<Contact/>}/>
        <Route path='/certificates' element={<Certificates/>}/>
       <Route path='/privacy-policy' element={<PrivacyPolicy/>}/>

    </Routes>
    <FloatingButtons/>
    <Footer/>
    </BrowserRouter>
  )
}

export default App