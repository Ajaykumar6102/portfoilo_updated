import React from 'react'
import './Resume.css';
import ajay_resume_img from '../../components/pages/ajayresume.jpg';

const Resume = () => {
  return (
    <div className='resume'>
        <a href="https://drive.google.com/file/d/10_r31E78FB0fNe04B8yARV0KU6nyCzQY/view?usp=drivesdk" target='blank'><img src={ajay_resume_img} alt="" /></a>
        <p>Here is my resume placed above,Crafted with care and precision.Feel free to explore its details</p>
    </div>
  )
}

export default Resume