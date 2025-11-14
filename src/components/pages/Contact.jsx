import React from 'react'
import './Contact.css';
import instagram_img from '../../components/pages/instagram.png';
import linkedin_img from '../../components/pages/linkedin.png';
import location_img from '../../components/pages/location.png';
import gmail_img from '../../components/pages/gmail.png';

const Contact = () => {
  return (
    <div className='contact'>
      <a href="mailto:maajaykumar6102@gmail.com" target='blank'><img src={gmail_img} alt="" /></a>
      <a href="https://www.instagram.com/ajayy_kumar._/profilecard/?igsh=MXdpM2VidnZ1bDBjbg==" target='blank'><img src={instagram_img} alt="" /></a>
      <a href="https://www.linkedin.com/in/ajaykumar306" target='blank'><img src={linkedin_img} alt="" /></a>
      <a href="https://maps.app.goo.gl/8bH98BUfVgxsegrn8" target='blank'><img src={location_img} alt="" /></a>

    </div>
  )
}

export default Contact