import React from 'react'
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import Marquee from './components/Marquee';
import About from './components/About';
import Eye from './components/Eye';
import Features from './components/Features';
import Cards from './components/Cards';
import Footer from './components/Footer';
import Designby from './components/Designby';

 import LocomotiveScroll from 'locomotive-scroll';
 
function App() {
 

const locomotiveScroll = new LocomotiveScroll();

  return (
    <div  className='w-full h-screen bg-zinc-900 text-white'>
      <Navbar />
      <LandingPage/>
      <Marquee/>
      <About/>
      <Eye/>
      <Features/>
      <Cards/>
      <Footer/>
      <Designby/>
    </div>
  )
}

export default App
