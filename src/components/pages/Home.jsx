import React from 'react'
import madurai1_img from './madurai1_img.jpeg';
import './Home.css';
const Home = () => {
  return (
    <div className='home'>
      <div className='home1'>
        <img src={madurai1_img} alt="madurai_img" />
      <p>Madurai is an energetic, ancient city on the Vaigai River in the South Indian state of Tamil Nadu. Its skyline is dominated by the 14 colorful gopurams (gateway towers) of Meenakshi Amman Temple. Covered in bright carvings of Hindu gods, the Dravidian-style temple is a major pilgrimage site. Millions attend the processions and ceremonies of April's Chithirai Festival celebrating Meenakshi and Lord Vishnu. </p>
      
      </div>
      <div className='home2'>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Natus beatae ratione aliquid modi illo nesciunt, sapiente quas blanditiis hic dignissimos exercitationem amet animi maiores asperiores voluptatibus reprehenderit, vero, doloribus autem?
      </div>
    </div>
  )
}

export default Home