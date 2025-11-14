import React from 'react'
import './Certificates.css';
import ajay_python_img from '../../components/pages/ajay_python_img.jpg'
import ajay_NPTEL_img from '../../components/pages/ajay_NPTEL_img.jpg'
import ajay_HTML_img from '../../components/pages/ajay_HTML_img.jpg'

const Certificates = () => {
  return (
    <div className='certificate'>
        
        <div className='certificate-content'>
            <a href="https://drive.google.com/file/d/10GmbsoMZ2SDgI6Wl1NegVnNkGaG8hmDo/view?usp=drivesdk" target='blank'><img src={ajay_python_img} alt="" /></a>
            <div>"Here is my "Python for Machine Learning" course certificate from "Great Learning" and You can check it out by click on the image"</div>
        </div>
        <div  className='certificate-content'>
            <a href="https://drive.google.com/file/d/10UDIeIKasnq2KV7xkxd3R41zHbi3Si2l/view?usp=drivesdk" target='blank' ><img src={ajay_NPTEL_img} alt="" /></a>
            <div>"Here is my "Python in Data Science" course certificate from "NPTEL" and You can check it out by click on the image"</div>
        </div>
        <div className='certificate-content'>
          <a href="https://drive.google.com/file/d/10MskD28XXoKT4qV9oAL8bE_ByCmEVYKx/view?usp=drivesdk" target='blank'><img src={ajay_HTML_img} alt="" /></a>
          <div>"Here is my "Frontend Development-HTML" course certificate from "Great Learning" and You can check it out by click on the image"</div>
        </div>
        
    </div>
  )
}

export default Certificates