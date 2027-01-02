import { BrowserRouter,Routes,Route,Link } from "react-router-dom";
import logo from './hhf.png'
import {useState} from 'react'
import menu from './menu-line.svg'
import close from './image101.svg'
import './Top.css'
import Home from './Home.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'
import Get from './Get.jsx'
import Outreach from './Outreach.jsx'

function Top(){
   const [display,setDisplay]=useState(true)

  return (
  
  <div className="container">
    <div className="top">
      <img src={logo} alt="" className="logo1" />
      <img src={display?menu:close} alt="nini" className='logo' onClick={()=>setDisplay(!display)} />
    </div>
 <BrowserRouter>
   {display?
   " ":
    <div className="browser">
     
   <nav>
    <Link to="/" className="option" onClick={()=>setDisplay(!display)}>Home</Link>
    <Link to="/about" className="option" onClick={()=>setDisplay(!display)}>About</Link>
     <Link to="/outreach" className="option" onClick={()=>setDisplay(!display)}>Outreach</Link>
    <Link to="/get" className="option" onClick={()=>setDisplay(!display)}>Get Involved</Link>
     <Link to="/contact" className="option" onClick={()=>setDisplay(!display)}>Contact</Link>
    
   </nav>
      </div>
  }
   <Routes>
     <Route path="/" element={<Home/>} / >
     <Route path="/about" element={<About/>} / >
      <Route path="/outreach" element={<Outreach/>} / >
       <Route path="/get" element={<Get/>} / >
        <Route path="/contact" element={<Contact/>} / >
   </Routes>
  </BrowserRouter>
 
  </div>
  )
}

export default Top