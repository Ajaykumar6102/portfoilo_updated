import React from 'react'
import ajay_portfolio_img from '../../components/pages/ajay_portfolio_image.jpeg';
import ajay_portfolio_img2 from '../../components/pages/ajay_portfolio_image2.png';
import ajay_portfolio_img3 from '../../components/pages/ajay_portfolio_image3.png';
import './About.css';

const About = () => {
  return (
    <div className='about'>
      <img src={ajay_portfolio_img3} alt="image" />
      <p>Hey there! I’m Ajay Kumar, and welcome to my portfolio.
Here you can explore my journey — from my education to my career and the work I’ve done along the way.
I’m excited to share my experiences and growth with you.</p>
    </div>
  )
}

export default About