import React, {useState} from 'react'
import {Link , NavLink} from 'react-router-dom'
import './Navbar.css'
import About from './pages/About';
import Academics from './pages/Academics';
import Project from './pages/Project';
import Certificates from './pages/Certificates';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import ProjectHead from './pages/ProjectHead';
import CertificateHead from './pages/CertificateHead';
import ResumeHead from './pages/ResumeHead';
import ContactHead from './pages/ContactHead';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav>
        <div className='nav-top'>
        {/* <div className='menu' onClick={() =>{
          setMenuOpen(!menuOpen);
        }}>
          <span></span>
          <span></span>
          <span></span>
        </div> */}
        <ul className={menuOpen ? 'open' : ''}>
            {/* <li><a href="#home">Home</a></li> */}
            <li><a href="#academics">Academics</a></li>
            <li><a href="#certificate">Certificate</a></li>
            <li><a href="#resume">Resume</a></li>
            {/* <li><a href="#contact">Contact</a></li> */}
        </ul>
      </div>
        
      <div>
        <section id="home" className="section"><About /></section>
        <section id="academics" className="section"><Academics /></section>
        <section className='section'><ProjectHead/></section>
        <section id="project" className="section"><Project/></section>
        <section className='section'><CertificateHead /></section>
        <section id='certificate' className='section'><Certificates/></section>
        <section className='section'><ResumeHead /></section>
        <section id='resume' className='section'><Resume/></section>
        <section className='section'><ContactHead/></section>
        <section id="contact" className="section"><Contact /></section>
      </div>
    </nav>
//     <nav className="navbar">
//       <div className='nav-header'>
//        <div className='menu' onClick={() =>{
//            setMenuOpen(!menuOpen);
//          }}>
//            <span></span>
//            <span></span>
//            <span></span>
//          </div> 
//        <div><a href="#home">Home</a></div>
//        <div><a href="#about">About</a></div>
//        <div><a href="#project">project</a></div>
//        <div><a href="#contact">Contact</a></div>
//       </div>

//       <section id="home" className="section">
//         <About />
// </section>

// <section id="about" className="section">
//   <Academics />
//   </section>
// <section id="project" className="section">
//         <Project/>
// </section>
// <section id="contact" className="section">
//   <h1>Contact</h1>
//   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, dolor sunt et repudiandae voluptate sed rerum, inventore a quia voluptates sint tenetur sequi, velit beatae recusandae id hic quod! Repellendus?</p>
// </section>
//     </nav>
  )
}

export default Navbar